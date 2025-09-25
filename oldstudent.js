const { MongoClient } = require('mongodb');

async function findOldestStudent() {
  const uri = 'mongodb://localhost:27017'; // Update if needed
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db('school');
    const students = db.collection('students');

    // Sort by age descending and get the first document
    const oldestStudent = await students
      .find({})
      .sort({ age: -1 }) // Descending order
      .limit(1)
      .toArray();

    if (oldestStudent.length > 0) {
      console.log('Oldest student:', oldestStudent[0]);
    } else {
      console.log(' No student records found.');
    }

  } catch (error) {
    console.error('❌ Error finding oldest student:', error);
  } finally {
    await client.close();
    console.log(' Connection closed');
  }
}

findOldestStudent();
