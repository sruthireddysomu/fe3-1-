const { MongoClient } = require('mongodb');

async function updateStudentMarks() {
  const uri = 'mongodb://localhost:27017'; // Update if needed
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db('school');
    const students = db.collection('students');

    // ✏️ Update one student's marks by +5
    const result = await students.updateOne(
      { name: 'Alice' }, // Change this to match the student you want to update
      { $inc: { marks: 5 } }
    );

    if (result.modifiedCount > 0) {
      console.log('✅ Marks updated successfully.');
    } else {
      console.log('⚠️ No matching student found or marks unchanged.');
    }

  } catch (error) {
    console.error('❌ Error updating marks:', error);
  } finally {
    await client.close();
    console.log('🔒 Connection closed');
  }
}

updateStudentMarks();
