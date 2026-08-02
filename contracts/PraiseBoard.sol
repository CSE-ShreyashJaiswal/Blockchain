// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/**
 * @title PraiseBoard
 * @notice A transparent tip jar where supporters send ETH with a short note.
 *         Every tip emits an event so the wall of supporters is built entirely
 *         from on-chain logs — no one can fake an entry.
 */
contract PraiseBoard {
    // ── State ──────────────────────────────────────────────────────────
    address public owner;
    uint256 public totalTips;
    uint256 public constant MAX_NOTE_LENGTH = 280;

    // ── Events ─────────────────────────────────────────────────────────
    /**
     * @dev Emitted on every successful tip.
     * @param sender  The wallet that sent the tip  (msg.sender).
     * @param amount  How much wei was sent          (msg.value).
     * @param note    The short message attached.
     * @param timestamp When the tip was recorded.
     */
    event TipReceived(
        address indexed sender,
        uint256 amount,
        string note,
        uint256 timestamp
    );

    // ── Modifiers ──────────────────────────────────────────────────────
    modifier onlyOwner() {
        require(msg.sender == owner, "Only the owner can call this");
        _;
    }

    // ── Constructor ────────────────────────────────────────────────────
    constructor() {
        owner = msg.sender;
    }

    // ── Core Functions ─────────────────────────────────────────────────

    /**
     * @notice Send a tip with a note. The note must be ≤ 280 characters.
     * @param _note A short message from the supporter.
     */
    function tip(string calldata _note) external payable {
        // Checks
        require(msg.value > 0, "Tip must be greater than zero");
        require(bytes(_note).length <= MAX_NOTE_LENGTH, "Note is too long (max 280 chars)");

        // Effects — state written BEFORE any external interaction (CEI pattern)
        totalTips += 1;

        // Emit event with msg.sender and msg.value (not function parameters)
        emit TipReceived(msg.sender, msg.value, _note, block.timestamp);

        // No external calls here — funds stay in the contract until withdraw
    }

    /**
     * @notice Owner withdraws all accumulated tips.
     */
    function withdraw() external onlyOwner {
        uint256 balance = address(this).balance;
        require(balance > 0, "Nothing to withdraw");

        // Effects before interactions (CEI pattern)
        // (no state to update here, but the pattern is followed)

        // Interactions
        (bool success, ) = payable(owner).call{value: balance}("");
        require(success, "Withdraw failed");
    }

    /**
     * @notice Check the contract's current balance.
     */
    function getBalance() external view returns (uint256) {
        return address(this).balance;
    }
}
