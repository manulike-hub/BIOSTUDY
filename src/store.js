const db = new Promise((resolve,reject)=>{
  const request = indexedDB.open('BioStudy',1)
  request.onupgradeneeded = ()=>request.result.createObjectStore('local')
  request.onsuccess = ()=>resolve(request.result)
  request.onerror = ()=>reject(request.error)
})

// ponytail: una instantánea del historial para uso personal. Separar por sesión si crece mucho.
export async function storage(key,value) {
  const database = await db
  return new Promise((resolve,reject)=>{
    const tx = database.transaction('local',value === undefined ? 'readonly' : 'readwrite')
    const store = tx.objectStore('local')
    const req = value === undefined ? store.get(key) : store.put(value,key)
    tx.oncomplete = ()=>resolve(req.result)
    tx.onabort = ()=>reject(tx.error)
  })
}
