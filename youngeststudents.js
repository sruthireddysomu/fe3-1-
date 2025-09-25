const { MongoClient } = require('mongodb');

async function findYoungestStudent() {
  const uri = 'mongodb://localhost:27017'; // Update if needed
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db('school');
    const students = db.collection('students');

    // 👶 Sort by age ascending and get the first document
    const youngestStudent = await students
      .find({})
      .sort({ age: 1 }) // Ascending order
      .limit(1)
      .toArray();

    if (youngestStudent.length > 0) {
      console.log('👶 Youngest student:', youngestStudent[0]);
    } else {
      console.log('⚠️ No student records found.');
    }

  } catch (error) {
    console.error('❌ Error finding youngest student:', error);
  } finally {
    await client.close();
    console.log('🔒 Connection closed');
  }
}

findYoungestStudent();
