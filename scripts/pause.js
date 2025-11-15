const hre = require("hardhat")


async function main(){
    const [deployer] = await hre.ethers.getSigners();

    const pauser = "0x8626f6940E2eb28930eFb4CeF49B2d1F2C9C1199"
    console.log("Pausing QCAM contract with owner:",pauser);

    //Get the contract
    const QCAM = await hre.ethers.getContractAt("QCAM","0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0");

    //Get the pauser_role
    const PAUSER_ROLE =  hre.ethers.utils.keccak256(hre.ethers.utils.toUtf8Bytes("PAUSER_ROLE"));
    const hasPauserRole = await QCAM.hasRole(PAUSER_ROLE,pauser);

    if(!hasPauserRole){
        console.log(`The pauser address : ${pauser} does'nt have access to pause the contract`);
        return;
    }

    const pauserSigner = await hre.ethers.getSigner(pauser);
    const QCAMWithPauser = QCAM.connect(pauserSigner);

    try{
        const tx = await QCAMWithPauser.pause();
        await tx.wait();
        console.log("The contract has been paused successfully");
    }catch(error){
        console.error("Error while pausing the contract:",error);
    }

    
}

main()
 .then(()=>process.exit(0))
 .catch((error)=>{
    console.log(error);
    process.exit(1);
 })