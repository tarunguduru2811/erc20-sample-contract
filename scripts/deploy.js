const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();

  console.log("Deploying MyToken with deployer:", deployer.address);

  // Define the addresses for the defaultAdmin, pauser, and minter
  const defaultAdmin = deployer.address; // Use the deployer's address as the default admin
  const pauser = "0x8626f6940E2eb28930eFb4CeF49B2d1F2C9C1199"; // Example address for pauser
  const minter = "0x8626f6940E2eb28930eFb4CeF49B2d1F2C9C1199"; // Example address for minter

  // Get the contract factory for MyToken
  const QCAM = await hre.ethers.getContractFactory("QCAM");

  // Deploy the contract with the required constructor arguments
  const qcam = await QCAM.deploy(defaultAdmin, pauser, minter);

  // Wait for the contract to be deployed
  await qcam.deployed();

  console.log("MyToken deployed to:", qcam.address);
  console.log("Default admin:", defaultAdmin);
  console.log("Pauser:", pauser);
  console.log("Minter:", minter);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
