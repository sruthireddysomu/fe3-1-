const { MongoClient } = require('mongodb');

async function findStudentsByCity() {
  const uri = 'mongodb://localhost:27017'; // Update if needed
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db('school');
    const students = db.collection('students');

    // 🔍 Find students where city is "Chennai" OR "Pune"
    const studentsByCity = await students.find({
      $or: [
        { city: 'Chennai' },
        { city: 'Pune' }
      ]
    }).toArray();

    console.log('🏙️ Students from Chennai or Pune:');
    studentsByCity.forEach((student, index) => {
      console.log(`${index + 1}.`, student);
    });

  } catch (error) {
    console.error('❌ Error finding students by city:', error);
  } finally {
    await client.close();
    console.log('🔒 Connection closed');
  }
}

findStudentsByCity();
