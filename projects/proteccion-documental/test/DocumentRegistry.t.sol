// SPDX-License-Identifier: MIT
pragma solidity 0.8.26;

import {Test} from "forge-std/Test.sol";
import {DocumentRegistry} from "../src/DocumentRegistry.sol";

contract DocumentRegistryTest is Test {
    DocumentRegistry internal registry;
    address internal admin = makeAddr("admin");
    address internal issuer;
    uint256 internal issuerKey;
    address internal other = makeAddr("other");
    bytes32 internal constant DOC = keccak256("doc-sintetico");
    bytes32 internal constant COMMITMENT = keccak256("compromiso");

    function setUp() public {
        (issuer, issuerKey) = makeAddrAndKey("issuer");
        registry = new DocumentRegistry(admin);
        vm.prank(admin);
        registry.setIssuer(issuer, true);
    }

    function _sign(bytes32 commitment, uint256 deadline) internal view returns (uint8, bytes32, bytes32) {
        bytes32 digest = registry.registrationDigest(DOC, commitment, registry.nonces(issuer), deadline);
        return vm.sign(issuerKey, digest);
    }

    function test_RegisterAndVerify() public {
        vm.prank(issuer);
        registry.register(DOC, COMMITMENT);
        assertTrue(registry.verify(DOC, 0, COMMITMENT));
        assertFalse(registry.verify(DOC, 0, keccak256("alterado")));
    }

    function test_RejectsUnauthorizedIssuer() public {
        vm.prank(other);
        vm.expectRevert(DocumentRegistry.Unauthorized.selector);
        registry.register(DOC, COMMITMENT);
    }

    function test_RejectsAnotherIssuerOverwriting() public {
        vm.prank(issuer);
        registry.register(DOC, COMMITMENT);
        vm.prank(admin);
        registry.setIssuer(other, true);
        vm.prank(other);
        vm.expectRevert(DocumentRegistry.Unauthorized.selector);
        registry.register(DOC, keccak256("suplantado"));
    }

    function test_RevokedVersionNoLongerVerifies() public {
        vm.startPrank(issuer);
        registry.register(DOC, COMMITMENT);
        registry.revoke(DOC, 0);
        vm.stopPrank();
        assertFalse(registry.verify(DOC, 0, COMMITMENT));
    }

    function test_SignatureRegistrationAndReplayRejected() public {
        uint256 deadline = block.timestamp + 1 hours;
        (uint8 v, bytes32 r, bytes32 s) = _sign(COMMITMENT, deadline);
        vm.prank(other);
        registry.registerWithSignature(issuer, DOC, COMMITMENT, deadline, v, r, s);
        assertEq(registry.nonces(issuer), 1);
        vm.expectRevert(DocumentRegistry.BadSignature.selector);
        registry.registerWithSignature(issuer, DOC, COMMITMENT, deadline, v, r, s);
    }

    function test_RejectsExpiredSignature() public {
        uint256 deadline = block.timestamp + 1;
        (uint8 v, bytes32 r, bytes32 s) = _sign(COMMITMENT, deadline);
        vm.warp(deadline + 1);
        vm.expectRevert(DocumentRegistry.Expired.selector);
        registry.registerWithSignature(issuer, DOC, COMMITMENT, deadline, v, r, s);
    }

    function test_RejectsModifiedCommitment() public {
        uint256 deadline = block.timestamp + 1 hours;
        (uint8 v, bytes32 r, bytes32 s) = _sign(COMMITMENT, deadline);
        vm.expectRevert(DocumentRegistry.BadSignature.selector);
        registry.registerWithSignature(issuer, DOC, keccak256("otro"), deadline, v, r, s);
    }

    function test_RejectsSignatureFromAnotherChain() public {
        uint256 deadline = block.timestamp + 1 hours;
        (uint8 v, bytes32 r, bytes32 s) = _sign(COMMITMENT, deadline);
        vm.chainId(block.chainid + 1);
        vm.expectRevert(DocumentRegistry.BadSignature.selector);
        registry.registerWithSignature(issuer, DOC, COMMITMENT, deadline, v, r, s);
    }

    function test_RejectsMalleableSignature() public {
        uint256 deadline = block.timestamp + 1 hours;
        (uint8 v, bytes32 r, bytes32 s) = _sign(COMMITMENT, deadline);
        uint256 order = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141;
        bytes32 highS = bytes32(order - uint256(s));
        uint8 flipped = v == 27 ? 28 : 27;
        vm.expectRevert(DocumentRegistry.BadSignature.selector);
        registry.registerWithSignature(issuer, DOC, COMMITMENT, deadline, flipped, r, highS);
    }

    function test_TwoStepAdminTransfer() public {
        vm.prank(admin);
        registry.transferAdmin(other);
        assertEq(registry.admin(), admin);
        vm.prank(other);
        registry.acceptAdmin();
        assertEq(registry.admin(), other);
    }

    /// @dev Propiedad: una versión registrada conserva su compromiso aunque se registren otras.
    function testFuzz_HistoryIsAppendOnly(bytes32 first, bytes32 second) public {
        vm.assume(first != bytes32(0) && second != bytes32(0));
        vm.startPrank(issuer);
        registry.register(DOC, first);
        registry.register(DOC, second);
        vm.stopPrank();
        assertEq(registry.versionCount(DOC), 2);
        assertEq(registry.getVersion(DOC, 0).commitment, first);
        assertEq(registry.getVersion(DOC, 1).commitment, second);
    }
}
