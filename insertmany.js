const { MongoClient } = require('mongodb');

async function insertMultipleStudents() {
  const uri = 'mongodb://localhost:27017'; // Update if using a different MongoDB URI
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db('school');
    const students = db.collection('students');

    // 👨‍🎓👩‍🎓 Multiple student records
    const studentList = [
      { name: 'Alice', age: 19, grade: 'B', subjects: ['English', 'History'] },
      { name: 'Bob', age: 21, grade: 'A', subjects: ['Math', 'Physics'] },
      { name: 'Charlie', age: 20, grade: 'C', subjects: ['Biology', 'Chemistry'] },
      { name: 'Diana', age: 22, grade: 'B+', subjects: ['Economics', 'Statistics'] }
    ];

    const result = await students.insertMany(studentList);
    console.log('✅ Students inserted with IDs:', result.insertedIds);

  } catch (error) {
    console.error('❌ Error inserting students:', error);
  } finally {
    await client.close();
    console.log('🔒 Connection closed');
  }
}

insertMultipleStudents();
