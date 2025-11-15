const hre = require("hardhat");

async function main() {
    const [deployer] = await ethers.getSigners();
    const minter = "0x8626f6940E2eb28930eFb4CeF49B2d1F2C9C1199"; // Minter address
    const recipient = "0x14dC79964da2C08b23698B3D3cc7Ca32193d9955"; // Recipient address

    console.log("Deployer:", deployer.address);
    console.log("Minter:", minter);
    console.log("Recipient:", recipient);

    // Get the contract instance
    const QCAM = await hre.ethers.getContractAt("QCAM", "0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0");
      // Check if the minter address has the MINTER_ROLE
     const MINTER_ROLE = hre.ethers.utils.keccak256(hre.ethers.utils.toUtf8Bytes("MINTER_ROLE"));
    const hasMinterRole = await QCAM.hasRole(MINTER_ROLE, minter);
     if (!hasMinterRole) {
        console.log(`The minter address (${minter}) does not have the MINTER_ROLE.`);
        return;
    }

    // Connect the contract with the minter's signer
    const minterSigner = await ethers.getSigner(minter);
    const QCAMWithMinter = QCAM.connect(minterSigner);

    // Specify the mint amount (in wei, adjust if needed)
    const amount = hre.ethers.utils.parseUnits("100", 18); // Minting 100 tokens

    // Mint the tokens to the recipient
    const tx = await QCAMWithMinter.mint(recipient, amount);
    await tx.wait();
    console.log(`Minted ${amount.toString()} tokens to ${recipient}`);
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
