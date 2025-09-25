const { MongoClient } = require('mongodb');

async function deleteOneStudent() {
  const uri = 'mongodb://localhost:27017'; // Update if needed
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db('school');
    const students = db.collection('students');

    // 🗑️ Delete one student by name
    const result = await students.deleteOne({ name: 'Alice' }); // Change 'Alice' to target another student

    if (result.deletedCount > 0) {
      console.log('✅ Student record deleted successfully.');
    } else {
      console.log('⚠️ No matching student found to delete.');
    }

  } catch (error) {
    console.error('❌ Error deleting student:', error);
  } finally {
    await client.close();
    console.log('🔒 Connection closed');
  }
}

deleteOneStudent();
