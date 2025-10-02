// SPDX-License-Identifier: MIT
pragma solidity ^0.8.18;

contract Donation {
    address public admin;
    uint public totalDonations;

    struct Donor {
        uint amount;
        uint timestamp;
    }

    mapping(address => Donor[]) public donors;

    constructor() {
        admin = msg.sender;
    }

    function donate() external payable {
        require(msg.value > 0, "Send some ETH");
        donors[msg.sender].push(Donor(msg.value, block.timestamp));
        totalDonations += msg.value;
    }

    function getDonations(address donor) external view returns (Donor[] memory) {
        return donors[donor];
    }
}
