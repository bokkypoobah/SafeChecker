# Example Safe Multisig Transaction To Be Executed

0xda4a4626d3e16e094de3225a751aab7128e96526 Legacy Curator Multisig  
0x47b7655Ee0fde88819F4d83B20A60223e5C6377D OG Curators Multisig  
0x5256d6d94eD14667fa1661a99F5B142B1e051B8e TheDAO Security Fund Multisig  
0x52016A661a6cd35d88d30297E8840998ac3Db756 Staking Withdrawal Multisig  
0x9641d764fc13c8B624c04430C7356C1C7C8102e2 Safe: Multi Send Call Only 1.4.1  
  method 0x8d80ff0a function multiSend(bytes memory transactions) public payable  


### Transaction To Approve After Checking

Safe 0x47b7655Ee0fde88819F4d83B20A60223e5C6377D Nonce 19

<kbd><img src="images/Example00001.png" width="400" /></kbd>  

<kbd><img src="images/Example00002.png" width="400" /></kbd>  

<kbd><img src="images/Example00003.png" width="400" /></kbd>  

> Safe 0x47b7655Ee0fde88819F4d83B20A60223e5C6377D Nonce 19  

#### Simulating

<kbd><img src="images/Example00004.png" width="400" /></kbd>  

<kbd><img src="images/Example00005.png" width="400" /></kbd>  

<kbd><img src="images/Example00006.png" width="400" /></kbd>  

> Simulating -> https://dashboard.tenderly.co/public/safe/safe-apps/simulator/0d088f4c-a974-4fb3-a479-9f250f05a61d

#### Executed

<kbd><img src="images/Example00007.png" width="400" /></kbd>  

<kbd><img src="images/Example00008.png" width="400" /></kbd>  

<kbd><img src="images/Example00009.png" width="400" /></kbd>  

> Executed https://etherscan.io/tx/0xad2839d4cc266166941a7585e46d2c4d9615ffc789a0ee6a46911083e3a26cc9

### Pre-Execution API Data

https://api.safe.global/tx-service/eth/api/v2/safes/0x47b7655Ee0fde88819F4d83B20A60223e5C6377D/multisig-transactions

```json
{
  "safe": "0x47b7655Ee0fde88819F4d83B20A60223e5C6377D",
  "to": "0x9641d764fc13c8B624c04430C7356C1C7C8102e2",
  "value": "0",
  "data": "0x8d80ff0a0000000000000000000000000000000000000000000000000000000000000020000000000000000000000000000000000000000000000000000000000000016b0052016a661a6cd35d88d30297e8840998ac3db75600000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000024d4d9bdcd18fd8aa5d0a1bd849a38c544dccddf9d4ea0f513eb8c9fed2652a026c5f18fbd0052016a661a6cd35d88d30297e8840998ac3db75600000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000024d4d9bdcd53e48816349229091089faff5aa4ea048cb0682d0c5c7f6fa91cb6cd8d9456db0052016a661a6cd35d88d30297e8840998ac3db75600000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000024d4d9bdcd3288ddaa8f81863633bc8bd77e3ba58f97d7c9de116e6f3f4f2775f91e966371000000000000000000000000000000000000000000",
  "operation": 1,
  "gasToken": "0x0000000000000000000000000000000000000000",
  "safeTxGas": "0",
  "baseGas": "0",
  "gasPrice": "0",
  "refundReceiver": "0x0000000000000000000000000000000000000000",
  "nonce": "19",
  "executionDate": null,
  "submissionDate": "2026-05-30T23:31:08.972592Z",
  "modified": "2026-06-03T19:53:46.533827Z",
  "blockNumber": null,
  "transactionHash": null,
  "safeTxHash": "0xa6b25b6a6480c4149340eb083899688244ad0dadb6265ce1e6378243d9f4beac",
  "proposer": "0x519d04B37bfff9667F03eA83d3346D6D85301ccb",
  "proposedByDelegate": null,
  "executor": null,
  "isExecuted": false,
  "isSuccessful": null,
  "ethGasPrice": null,
  "maxFeePerGas": null,
  "maxPriorityFeePerGas": null,
  "gasUsed": null,
  "fee": null,
  "payment": null,
  "origin": "{\"url\": \"https://app.safe.global\", \"name\": \"\", \"note\": null}",
  "dataDecoded": {
    "method": "multiSend",
    "parameters": [
      {
        "name": "transactions",
        "type": "bytes",
        "value": "0x0052016a661a6cd35d88d30297e8840998ac3db75600000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000024d4d9bdcd18fd8aa5d0a1bd849a38c544dccddf9d4ea0f513eb8c9fed2652a026c5f18fbd0052016a661a6cd35d88d30297e8840998ac3db75600000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000024d4d9bdcd53e48816349229091089faff5aa4ea048cb0682d0c5c7f6fa91cb6cd8d9456db0052016a661a6cd35d88d30297e8840998ac3db75600000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000024d4d9bdcd3288ddaa8f81863633bc8bd77e3ba58f97d7c9de116e6f3f4f2775f91e966371",
        "valueDecoded": [
          {
            "operation": 0,
            "to": "0x52016A661a6cd35d88d30297E8840998ac3Db756",
            "value": "0",
            "data": "0xd4d9bdcd18fd8aa5d0a1bd849a38c544dccddf9d4ea0f513eb8c9fed2652a026c5f18fbd",
            "dataDecoded": {
              "method": "approveHash",
              "parameters": [
                {
                  "name": "hashToApprove",
                  "type": "bytes32",
                  "value": "0x18fd8aa5d0a1bd849a38c544dccddf9d4ea0f513eb8c9fed2652a026c5f18fbd"
                }
              ]
            }
          },
          {
            "operation": 0,
            "to": "0x52016A661a6cd35d88d30297E8840998ac3Db756",
            "value": "0",
            "data": "0xd4d9bdcd53e48816349229091089faff5aa4ea048cb0682d0c5c7f6fa91cb6cd8d9456db",
            "dataDecoded": {
              "method": "approveHash",
              "parameters": [
                {
                  "name": "hashToApprove",
                  "type": "bytes32",
                  "value": "0x53e48816349229091089faff5aa4ea048cb0682d0c5c7f6fa91cb6cd8d9456db"
                }
              ]
            }
          },
          {
            "operation": 0,
            "to": "0x52016A661a6cd35d88d30297E8840998ac3Db756",
            "value": "0",
            "data": "0xd4d9bdcd3288ddaa8f81863633bc8bd77e3ba58f97d7c9de116e6f3f4f2775f91e966371",
            "dataDecoded": {
              "method": "approveHash",
              "parameters": [
                {
                  "name": "hashToApprove",
                  "type": "bytes32",
                  "value": "0x3288ddaa8f81863633bc8bd77e3ba58f97d7c9de116e6f3f4f2775f91e966371"
                }
              ]
            }
          }
        ]
      }
    ]
  },
  "confirmationsRequired": 3,
  "confirmations": [
    {
      "owner": "0x519d04B37bfff9667F03eA83d3346D6D85301ccb",
      "submissionDate": "2026-05-30T23:31:09.002995Z",
      "transactionHash": null,
      "signature": "0xcfb01516bfd8812a7a2b66655ce406fba6b9930525086e090a38686af2bb13a74d8b0fd41f0499693d4c14cc91368ad6cfbff18034576109128cffaaab7452631b",
      "signatureType": "EOA"
    },
    {
      "owner": "0x73b78d01733F883B6Ec4F15Ac42EE624Aaf53016",
      "submissionDate": "2026-06-03T19:53:46.533827Z",
      "transactionHash": null,
      "signature": "0x8e247376c429e9960f88dbbaa39b8242af4fb70e30e2e02d45ae042aa386d86579c4763f967377abfd63bfe551d87fa0bb09b36dac28b4bba24e4bf76387bec81c",
      "signatureType": "EOA"
    }
  ],
  "trusted": true,
  "signatures": null
}
```

<br />

<hr />


#### Sub transaction 1

ApproveHash 0x18fd8aa5d0a1bd849a38c544dccddf9d4ea0f513eb8c9fed2652a026c5f18fbd

https://api.safe.global/tx-service/eth/api/v2/multisig-transactions/0x18fd8aa5d0a1bd849a38c544dccddf9d4ea0f513eb8c9fed2652a026c5f18fbd

```json
{
  "safe":"0x52016A661a6cd35d88d30297E8840998ac3Db756",
  "to":"0x00000961Ef480Eb55e80D19ad83579A64c007002",
  "value":"1",
  "data":"0x8cd9e5a5d43ec05ab04220ee859ef04ba08cd04a83c1a2dc14ee3a587cd86512f53a686b58219a4214cbc288e466fdb500000061c9f36800",
  "operation":0,
  "gasToken":"0x0000000000000000000000000000000000000000",
  "safeTxGas":"0",
  "baseGas":"0",
  "gasPrice":"0",
  "refundReceiver":"0x0000000000000000000000000000000000000000",
  "nonce":"6",
  "executionDate":null,
  "submissionDate":"2026-05-28T21:19:49.246730Z",
  "modified":"2026-06-01T20:35:47Z",
  "blockNumber":null,
  "transactionHash":null,
  "safeTxHash":"0x18fd8aa5d0a1bd849a38c544dccddf9d4ea0f513eb8c9fed2652a026c5f18fbd",
  "proposer":"0x5256d6d94eD14667fa1661a99F5B142B1e051B8e",
  "proposedByDelegate":"0x519d04B37bfff9667F03eA83d3346D6D85301ccb",
  "executor":null,
  "isExecuted":false,
  "isSuccessful":null,
  "ethGasPrice":null,
  "maxFeePerGas":null,
  "maxPriorityFeePerGas":null,
  "gasUsed":null,
  "fee":null,
  "payment":null,
  "origin":"{\"url\": \"https://apps-portal.safe.global/tx-builder/\", \"name\": \"Transaction Builder\", \"note\": null}",
  "dataDecoded":null,
  "confirmationsRequired":2,
  "confirmations":[
    {
      "owner":"0x5256d6d94eD14667fa1661a99F5B142B1e051B8e",
      "submissionDate":"2026-06-01T20:35:47Z",
      "transactionHash":"0x81aead23b7c247730586089f71130de6f02093afdd31dd5f37996a2491414cd7",
      "signature":"0x0000000000000000000000005256d6d94ed14667fa1661a99f5b142b1e051b8e000000000000000000000000000000000000000000000000000000000000000001",
      "signatureType":"APPROVED_HASH"
    }
  ],
  "trusted":true,
  "signatures":null
}
```

0x52016A661a6cd35d88d30297E8840998ac3Db756 TheDAO: Staking Withdrawal Multisig with balance 37.414452830368593753e
0x00000961Ef480Eb55e80D19ad83579A64c007002 contract with balance 0.15e


<br />

<hr />

#### Sub transaction 2

ApproveHash 0x53e48816349229091089faff5aa4ea048cb0682d0c5c7f6fa91cb6cd8d9456db

https://api.safe.global/tx-service/eth/api/v2/multisig-transactions/0x53e48816349229091089faff5aa4ea048cb0682d0c5c7f6fa91cb6cd8d9456db

```json
{
  "safe":"0x52016A661a6cd35d88d30297E8840998ac3Db756",
  "to":"0xAdFb8D27671F14f297eE94135e266aAFf8752e35",
  "value":"0",
  "data":"0xe521136f0000000000000000000000005256d6d94ed14667fa1661a99f5b142b1e051b8e",
  "operation":0,
  "gasToken":"0x0000000000000000000000000000000000000000",
  "safeTxGas":"0",
  "baseGas":"0",
  "gasPrice":"0",
  "refundReceiver":"0x0000000000000000000000000000000000000000",
  "nonce":"7",
  "executionDate":null,
  "submissionDate":"2026-05-28T21:21:38.343965Z",
  "modified":"2026-06-01T20:35:47Z",
  "blockNumber":null,
  "transactionHash":null,
  "safeTxHash":"0x53e48816349229091089faff5aa4ea048cb0682d0c5c7f6fa91cb6cd8d9456db",
  "proposer":"0x5256d6d94eD14667fa1661a99F5B142B1e051B8e",
  "proposedByDelegate":"0x519d04B37bfff9667F03eA83d3346D6D85301ccb",
  "executor":null,
  "isExecuted":false,
  "isSuccessful":null,
  "ethGasPrice":null,
  "maxFeePerGas":null,
  "maxPriorityFeePerGas":null
  ,"gasUsed":null,
  "fee":null,
  "payment":null,
  "origin":"{\"url\": \"https://apps-portal.safe.global/tx-builder/\", \"name\": \"Transaction Builder\", \"note\": null}",
  "dataDecoded":{
    "method":"setRewardRecipient",
    "parameters":[
      {"name":"_rewardRecipient","type":"address","value":"0x5256d6d94eD14667fa1661a99F5B142B1e051B8e"}
      ]},
  "confirmationsRequired":2,
  "confirmations":[
    {
      "owner":"0x5256d6d94eD14667fa1661a99F5B142B1e051B8e",
      "submissionDate":"2026-06-01T20:35:47Z",
      "transactionHash":"0x81aead23b7c247730586089f71130de6f02093afdd31dd5f37996a2491414cd7",
      "signature":"0x0000000000000000000000005256d6d94ed14667fa1661a99f5b142b1e051b8e000000000000000000000000000000000000000000000000000000000000000001",
      "signatureType":"APPROVED_HASH"
    }
  ],
  "trusted":true,
  "signatures":null,
}
```

0x52016A661a6cd35d88d30297E8840998ac3Db756 TheDAO: Staking Withdrawal Multisig with balance 37.414452830368593753e

0xAdFb8D27671F14f297eE94135e266aAFf8752e35 Fee recipient with balance 60.639276731500838095
- Proxy with implementation at 0x5Cc9F1fCB464423F81027DC6DD39eDf751e9a584

0x5Cc9F1fCB464423F81027DC6DD39eDf751e9a584 function 0xe521136f

```
function setRewardRecipient(address rewardAddress) external {
    rewardRecipient[msg.sender] = rewardAddress;
    emit SetRewardRecipient(msg.sender, rewardAddress);
}
```


<br />

<hr />

#### Sub transaction 3

ApproveHash 0x3288ddaa8f81863633bc8bd77e3ba58f97d7c9de116e6f3f4f2775f91e966371

https://api.safe.global/tx-service/eth/api/v2/multisig-transactions/0x3288ddaa8f81863633bc8bd77e3ba58f97d7c9de116e6f3f4f2775f91e966371

```json
{
  "safe":"0x52016A661a6cd35d88d30297E8840998ac3Db756",
  "to":"0x755cdba6AE4F479f7164792B318b2a06c759833B",
  "value":"420000000000000000000",
  "data":null,
  "operation":0,
  "gasToken":"0x0000000000000000000000000000000000000000",
  "safeTxGas":"0",
  "baseGas":"0",
  "gasPrice":"0",
  "refundReceiver":"0x0000000000000000000000000000000000000000",
  "nonce":"8",
  "executionDate":null,
  "submissionDate":"2026-05-28T21:33:51.600313Z",
  "modified":"2026-05-28T21:33:51.600313Z",
  "blockNumber":null,
  "transactionHash":null,
  "safeTxHash":"0x3288ddaa8f81863633bc8bd77e3ba58f97d7c9de116e6f3f4f2775f91e966371",
  "proposer":"0x5256d6d94eD14667fa1661a99F5B142B1e051B8e",
  "proposedByDelegate":"0x519d04B37bfff9667F03eA83d3346D6D85301ccb",
  "executor":null,
  "isExecuted":false,
  "isSuccessful":null,
  "ethGasPrice":null,
  "maxFeePerGas":null,
  "maxPriorityFeePerGas":null,
  "gasUsed":null,
  "fee":null,
  "payment":null,
  "origin":"{\"url\": \"https://apps-portal.safe.global/tx-builder/\", \"name\": \"Transaction Builder\", \"note\": null}",
  "dataDecoded":null,
  "confirmationsRequired":2,
  "confirmations":[],
  "trusted":true,
  "signatures":null
}
```

0x52016A661a6cd35d88d30297E8840998ac3Db756 TheDAO: Staking Withdrawal Multisig with balance 37.414452830368593753e. getOwners returns [0x5256d6d94eD14667fa1661a99F5B142B1e051B8e, 0x47b7655Ee0fde88819F4d83B20A60223e5C6377D]

0x755cdba6AE4F479f7164792B318b2a06c759833B ExtraBalDaoWithdrawal with balance 629.586491716338877876e

"value":"420000000000000000000" 420_000_000_000_000_000_000

<br />

<hr />

### Safe: Multi Send Call Only 1.4.1

Address 0x9641d764fc13c8B624c04430C7356C1C7C8102e2

Method 0x8d80ff0a

```
// SPDX-License-Identifier: LGPL-3.0-only
pragma solidity >=0.7.0 <0.9.0;

/**
 * @title Multi Send Call Only - Allows to batch multiple transactions into one, but only calls
 * @notice The guard logic is not required here as this contract doesn't support nested delegate calls
 * @author Stefan George - @Georgi87
 * @author Richard Meissner - @rmeissner
 */
contract MultiSendCallOnly {
    /**
     * @dev Sends multiple transactions and reverts all if one fails.
     * @param transactions Encoded transactions. Each transaction is encoded as a packed bytes of
     *                     operation has to be uint8(0) in this version (=> 1 byte),
     *                     to as a address (=> 20 bytes),
     *                     value as a uint256 (=> 32 bytes),
     *                     data length as a uint256 (=> 32 bytes),
     *                     data as bytes.
     *                     see abi.encodePacked for more information on packed encoding
     * @notice The code is for most part the same as the normal MultiSend (to keep compatibility),
     *         but reverts if a transaction tries to use a delegatecall.
     * @notice This method is payable as delegatecalls keep the msg.value from the previous call
     *         If the calling method (e.g. execTransaction) received ETH this would revert otherwise
     */
    function multiSend(bytes memory transactions) public payable {
        // solhint-disable-next-line no-inline-assembly
        assembly {
            let length := mload(transactions)
            let i := 0x20
            for {
                // Pre block is not used in "while mode"
            } lt(i, length) {
                // Post block is not used in "while mode"
            } {
                // First byte of the data is the operation.
                // We shift by 248 bits (256 - 8 [operation byte]) it right since mload will always load 32 bytes (a word).
                // This will also zero out unused data.
                let operation := shr(0xf8, mload(add(transactions, i)))
                // We offset the load address by 1 byte (operation byte)
                // We shift it right by 96 bits (256 - 160 [20 address bytes]) to right-align the data and zero out unused data.
                let to := shr(0x60, mload(add(transactions, add(i, 0x01))))
                // We offset the load address by 21 byte (operation byte + 20 address bytes)
                let value := mload(add(transactions, add(i, 0x15)))
                // We offset the load address by 53 byte (operation byte + 20 address bytes + 32 value bytes)
                let dataLength := mload(add(transactions, add(i, 0x35)))
                // We offset the load address by 85 byte (operation byte + 20 address bytes + 32 value bytes + 32 data length bytes)
                let data := add(transactions, add(i, 0x55))
                let success := 0
                switch operation
                case 0 {
                    success := call(gas(), to, value, data, dataLength, 0, 0)
                }
                // This version does not allow delegatecalls
                case 1 {
                    revert(0, 0)
                }
                if eq(success, 0) {
                    revert(0, 0)
                }
                // Next entry starts at 85 byte + data length
                i := add(i, add(0x55, dataLength))
            }
        }
    }
}
```
