const { MongoClient } = require('mongodb');

async function findCSEStudents() {
  const uri = 'mongodb://localhost:27017'; 
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db('school');
    const students = db.collection('students');

    //  Find students where branch is "CSE"
    const cseStudents = await students.find({ branch: 'CSE' }).toArray();

    console.log('🎓 Students in CSE branch:');
    cseStudents.forEach((student, index) => {
      console.log(`${index + 1}.`, student);
    });

  } catch (error) {
    console.error('❌ Error finding CSE students:', error);
  } finally {
    await client.close();
    console.log('🔒 Connection closed');
  }
}

findCSEStudents();
