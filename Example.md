# Example

Safe 0x47b7655Ee0fde88819F4d83B20A60223e5C6377D Nonce 19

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

### Sub transaction 1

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

### Sub transaction 2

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

### Sub transaction 3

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
