const web3 = new Web3(window.ethereum);

const contractAddress = '0x5FbDB2315678afecb367f032d93F642f64180aa3';

const contractAbi = [
    {
      "inputs": [],
      "name": "Count",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "dicrement",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "getCount",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "increment",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "value",
          "type": "uint256"
        }
      ],
      "name": "setCount",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    }
  ]

const contract = new web3.eth.Contract(contractAbi, contractAddress);

document.addEventListener("DOMContentLoaded", () => {
    const connectionButton = document.getElementById("connectionButton");
    connectionButton.addEventListener("click", connectWallet);
    const setValueButton = document.getElementById("submitValue");
    setValueButton.addEventListener("click", setValue);
    const incrementButton = document.getElementById("inc");
    incrementButton.addEventListener("click", incrementCounter);
    const dicrementButton = document.getElementById("dic");
    dicrementButton.addEventListener("click", dicrementCounter);

})


async function getAccounts(){
    const accounts = await window.ethereum.request({
        "method": 'eth_requestAccounts',
        "params": []
    }).catch((err) => {
        if(err.code === 4001){
            console.warn("Please connect to metamask");
        }
        else {
            console.log(err);
        }
    })
    return accounts;
}

function drawAccountInfo(account){
    const accountInfoLabel = document.getElementById("accountInfoLabel");
    accountInfoLabel.textContent = account;
    accountInfoLabel.style.color='garkgreen';
    getCurrentValue();
}

async function connectWallet()
{
    if(window.ethereum){
        const accounts = await getAccounts();
        console.log(accounts);
        drawAccountInfo(accounts[0]);

        const contractCount = await contract.methods.getCount().call();
        // .then((result) => {
        //     console.log("Contract count: ", result);
        // }).catch((err) => {
        //     console.error("Error: ", err);
        // })

        //alert(`Contract count:  ${contractCount}`);

        //await contract.methods.setCount(100).send({from: accounts[0]});

        //alert(`Contract count: ${await contract.methods.getCount().call()}`);

    }else{
        console.log("No web3 provider detected");
    }
}

async function setValue()
{
    const val = document.getElementById("counterValue").value;
    const accounts = await getAccounts();

    await contract.methods.setCount(val).send({from: accounts[0]});
    console.log("New value ", val, " set for counter");
    getCurrentValue();
}

async function getCurrentValue()
{
  const elem = document.getElementById("currentValue");
  elem.innerHTML = await contract.methods.getCount().call();
  elem.style.color='orange';
}

async function incrementCounter()
{
  const accounts = await getAccounts();
  await contract.methods.increment().send({from: accounts[0]});
  console.log("Counter++");
  getCurrentValue();
}

async function dicrementCounter()
{
  const accounts = await getAccounts();
  await contract.methods.dicrement().send({from: accounts[0]});
  console.log("Counter--");
  getCurrentValue();
}