const { MongoClient } = require('mongodb');

async function findOneStudent() {
  const uri = 'mongodb://localhost:27017'; // Update if needed
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db('school');
    const students = db.collection('students');

    // 🔍 Find one student by name
    const student = await students.findOne({ name: 'Alice' });

    if (student) {
      console.log('✅ Student found:', student);
    } else {
      console.log('⚠️ No student found with that name.');
    }

  } catch (error) {
    console.error('❌ Error finding student:', error);
  } finally {
    await client.close();
    console.log('🔒 Connection closed');
  }
}

findOneStudent();
