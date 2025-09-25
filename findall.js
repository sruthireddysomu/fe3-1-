const { MongoClient } = require('mongodb');

async function findAllStudents() {
  const uri = 'mongodb://localhost:27017'; // Update if using a different MongoDB URI
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db('school');
    const students = db.collection('students');

    // 🔍 Find all documents
    const allStudents = await students.find({}).toArray();

    console.log('📚 All student records:');
    allStudents.forEach((student, index) => {
      console.log(`${index + 1}.`, student);
    });

  } catch (error) {
    console.error('❌ Error fetching students:', error);
  } finally {
    await client.close();
    console.log('🔒 Connection closed');
  }
}

findAllStudents();
