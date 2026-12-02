// SPDX-License-Identifier: MIT
pragma solidity 0.8.26;

/// @title DocumentRegistry — registro educativo de compromisos de documentos
/// @notice Solo para redes locales. No está auditado ni destinado a producción.
/// @dev En la cadena solo viven identificadores opacos y compromisos con sal:
///      nunca documentos, claves ni datos personales.
contract DocumentRegistry {
    struct Version {
        bytes32 commitment;
        uint64 registeredAt;
        bool revoked;
    }

    bytes32 private constant DOMAIN_TYPEHASH =
        keccak256("EIP712Domain(string name,string version,uint256 chainId,address verifyingContract)");
    bytes32 private constant REGISTER_TYPEHASH =
        keccak256("Register(bytes32 documentId,bytes32 commitment,uint256 nonce,uint256 deadline)");
    /// @dev Mitad del orden de secp256k1: se rechazan las firmas con `s` alto (maleables).
    uint256 private constant HALF_ORDER = 0x7FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF5D576E7357A4501DDFE92F46681B20A0;

    address public admin;
    address public pendingAdmin;
    mapping(address account => bool allowed) public isIssuer;
    mapping(bytes32 documentId => address issuer) public ownerOf;
    mapping(address issuer => uint256 nonce) public nonces;
    mapping(bytes32 documentId => Version[] history) private _versions;

    error Unauthorized();
    error ZeroValue();
    error Expired();
    error BadSignature();
    error UnknownVersion();

    event IssuerSet(address indexed account, bool allowed);
    event AdminTransferStarted(address indexed current, address indexed next);
    event AdminTransferred(address indexed previous, address indexed current);
    event Registered(bytes32 indexed documentId, uint256 indexed version, bytes32 commitment, address indexed issuer);
    event Revoked(bytes32 indexed documentId, uint256 indexed version);

    constructor(address initialAdmin) {
        if (initialAdmin == address(0)) revert ZeroValue();
        admin = initialAdmin;
    }

    function setIssuer(address account, bool allowed) external {
        if (msg.sender != admin) revert Unauthorized();
        if (account == address(0)) revert ZeroValue();
        isIssuer[account] = allowed;
        emit IssuerSet(account, allowed);
    }

    /// @notice Cambio de administrador en dos pasos para no perder el control por un error de dirección.
    function transferAdmin(address next) external {
        if (msg.sender != admin) revert Unauthorized();
        pendingAdmin = next;
        emit AdminTransferStarted(admin, next);
    }

    function acceptAdmin() external {
        if (msg.sender != pendingAdmin) revert Unauthorized();
        emit AdminTransferred(admin, msg.sender);
        admin = msg.sender;
        delete pendingAdmin;
    }

    function register(bytes32 documentId, bytes32 commitment) external {
        _register(msg.sender, documentId, commitment);
    }

    /// @notice Registra con una firma EIP-712 del emisor; cualquiera puede enviar la transacción.
    function registerWithSignature(
        address issuer,
        bytes32 documentId,
        bytes32 commitment,
        uint256 deadline,
        uint8 v,
        bytes32 r,
        bytes32 s
    ) external {
        if (block.timestamp > deadline) revert Expired();
        if (uint256(s) > HALF_ORDER) revert BadSignature();
        bytes32 digest = registrationDigest(documentId, commitment, nonces[issuer], deadline);
        address signer = ecrecover(digest, v, r, s);
        if (signer == address(0) || signer != issuer) revert BadSignature();
        // El nonce se consume antes de registrar: la misma firma no sirve dos veces.
        nonces[issuer] += 1;
        _register(issuer, documentId, commitment);
    }

    function registrationDigest(bytes32 documentId, bytes32 commitment, uint256 nonce, uint256 deadline)
        public
        view
        returns (bytes32)
    {
        bytes32 structHash = keccak256(abi.encode(REGISTER_TYPEHASH, documentId, commitment, nonce, deadline));
        return keccak256(abi.encodePacked("\x19\x01", domainSeparator(), structHash));
    }

    /// @dev Se calcula en cada llamada para que una bifurcación de cadena cambie el dominio.
    function domainSeparator() public view returns (bytes32) {
        return keccak256(
            abi.encode(DOMAIN_TYPEHASH, keccak256("DocumentRegistry"), keccak256("1"), block.chainid, address(this))
        );
    }

    function revoke(bytes32 documentId, uint256 version) external {
        if (msg.sender != ownerOf[documentId] || !isIssuer[msg.sender]) revert Unauthorized();
        if (version >= _versions[documentId].length) revert UnknownVersion();
        _versions[documentId][version].revoked = true;
        emit Revoked(documentId, version);
    }

    function versionCount(bytes32 documentId) external view returns (uint256) {
        return _versions[documentId].length;
    }

    function getVersion(bytes32 documentId, uint256 version) public view returns (Version memory) {
        if (version >= _versions[documentId].length) revert UnknownVersion();
        return _versions[documentId][version];
    }

    function verify(bytes32 documentId, uint256 version, bytes32 commitment) external view returns (bool) {
        Version memory stored = getVersion(documentId, version);
        return !stored.revoked && stored.commitment == commitment;
    }

    function _register(address issuer, bytes32 documentId, bytes32 commitment) private {
        if (!isIssuer[issuer]) revert Unauthorized();
        if (documentId == bytes32(0) || commitment == bytes32(0)) revert ZeroValue();
        address current = ownerOf[documentId];
        if (current == address(0)) ownerOf[documentId] = issuer;
        else if (current != issuer) revert Unauthorized();
        _versions[documentId].push(Version(commitment, uint64(block.timestamp), false));
        emit Registered(documentId, _versions[documentId].length - 1, commitment, issuer);
    }
}
