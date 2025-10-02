import hre from "hardhat";

const { ethers } = hre;

async function main() {
    // Get contract factory
    const Donation = await ethers.getContractFactory("Donation");

    // Deploy contract
    const donation = await Donation.deploy();

    // Wait for deployment
    await donation.waitForDeployment();

    // Log deployed contract address
    console.log("Donation deployed to:", donation.target);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
