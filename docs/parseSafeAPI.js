async function parseSafeAPIMultisigTransactions(data, db, chainId) {
  console.log(now() + " parseSafeAPIMultisigTransactions - count: " + data.count);
  console.log(now() + " parseSafeAPIMultisigTransactions - countUniqueNonce: " + data.countUniqueNonce);
  // console.log(now() + " parseSafeAPIMultisigTransactions - data: " + JSON.stringify(data, null, 2));

  const records = [];
  for (const [index, result] of data.results.entries()) {
    console.log(now() + " parseSafeAPIMultisigTransactions - result[" + index + "]: " + JSON.stringify(result, null, 2));
    records.push({ chainId, ...result });
  }

  await db.safeAPIMultisigTransactions.bulkAdd(records).then(function(lastKey) {
    console.log(now() + " parseSafeAPIMultisigTransactions - bulkAdd lastKey: " + JSON.stringify(lastKey));
    }).catch(Dexie.BulkError, function(e) {
      console.log(now() + " parseSafeAPIMultisigTransactions - bulkAdd e: " + JSON.stringify(e.failures, null, 2));
    });

}
