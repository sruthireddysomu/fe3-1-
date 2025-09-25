const { MongoClient } = require('mongodb');

async function countStudents() {
  const uri = 'mongodb://localhost:27017'; // Update if needed
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db('school');
    const students = db.collection('students');

    // 🔢 Count all documents
    const total = await students.countDocuments();
    console.log('🎓 Total number of students:', total);

  } catch (error) {
    console.error('❌ Error counting students:', error);
  } finally {
    await client.close();
    console.log('🔒 Connection closed');
  }
}

countStudents();
