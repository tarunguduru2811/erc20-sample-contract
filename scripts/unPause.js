const hre = require("hardhat")

async function main(){
    const [deployer] = await hre.ethers.getSigners(); 
    const pauser = "0x8626f6940E2eb28930eFb4CeF49B2d1F2C9C1199";

    console.log("Pausing QCAM contract with owner:",pauser);

    const QCAM = await hre.ethers.getContractAt("QCAM","0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0");

    const PAUSER_ROLE = hre.ethers.utils.keccak256(hre.ethers.utils.toUtf8Bytes("PAUSER_ROLE"));
    const hasPauserRole = await QCAM.hasRole(PAUSER_ROLE,pauser)

    if(!hasPauserRole){
        console.log(`The address:${pauser} does'nt have access to unpause the contract`);
        return;
    }

    const pauserSigner = await hre.ethers.getSigner(pauser);
    const QCAMWithPauser = await QCAM.connect(pauserSigner);

    try{
        const tx = await QCAMWithPauser.unpause();
        await tx.wait();
        console.log("The Contact has been unpaused successfully");
    }catch(err){
        console.error("Error while unpausing the contract",err);
    }
    
}

main()
 .then(()=>process.exit(0))
 .catch((error)=>{
    console.log(error);
    process.exit(1);
 })