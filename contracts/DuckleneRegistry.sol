// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title DuckleneRegistry
 * @dev Stores verification hashes of analysis results for transparency and integrity.
 */
contract DuckleneRegistry {
    struct Analysis {
        bytes32 resultHash;
        uint256 timestamp;
        address analyst;
        string targetType; // e.g., "wallet", "contract", "project"
        string targetIdentifier; // e.g., address or project name
    }

    mapping(bytes32 => Analysis) public analyses;
    bytes32[] public allAnalysisIds;

    event AnalysisStored(bytes32 indexed analysisId, address indexed analyst, string targetType, string targetIdentifier);

    /**
     * @dev Stores a new analysis hash.
     * @param targetType The type of entity analyzed.
     * @param targetIdentifier The identifier of the entity.
     * @param resultHash The hash of the analysis result text.
     */
    function storeAnalysis(
        string memory targetType,
        string memory targetIdentifier,
        bytes32 resultHash
    ) public returns (bytes32) {
        bytes32 analysisId = keccak256(abi.encodePacked(targetType, targetIdentifier, block.timestamp, msg.sender));
        
        analyses[analysisId] = Analysis({
            resultHash: resultHash,
            timestamp: block.timestamp,
            analyst: msg.sender,
            targetType: targetType,
            targetIdentifier: targetIdentifier
        });

        allAnalysisIds.push(analysisId);

        emit AnalysisStored(analysisId, msg.sender, targetType, targetIdentifier);
        return analysisId;
    }

    /**
     * @dev Verifies if a result matches the stored hash.
     * @param analysisId The ID of the analysis.
     * @param resultText The text to verify.
     */
    function verifyAnalysis(bytes32 analysisId, string memory resultText) public view returns (bool) {
        return analyses[analysisId].resultHash == keccak256(abi.encodePacked(resultText));
    }

    function getAnalysisCount() public view returns (uint256) {
        return allAnalysisIds.length;
    }
}
