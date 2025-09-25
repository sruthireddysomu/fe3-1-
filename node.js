const { MongoClient } = require('mongodb');

async function runCRUDOperations() {
  const uri = 'mongodb://localhost:27017'; // Replace with your MongoDB URI if different
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db('school');
    const students = db.collection('students');

    // 1️⃣ CREATE: Insert a student
    const newStudent = {
      name: 'John Doe',
      age: 20,
      grade: 'A',
      subjects: ['Math', 'Science']
    };
    const insertResult = await students.insertOne(newStudent);
    console.log('✅ Student inserted with ID:', insertResult.insertedId);

    // 2️⃣ READ: Find the student
    const foundStudent = await students.findOne({ name: 'John Doe' });
    console.log('📖 Student found:', foundStudent);

    // 3️⃣ UPDATE: Update the student's grade
    const updateResult = await students.updateOne(
      { name: 'John Doe' },
      { $set: { grade: 'A+' } }
    );
    console.log('✏️ Documents updated:', updateResult.modifiedCount);

    // 4️⃣ DELETE: Remove the student
    const deleteResult = await students.deleteOne({ name: 'John Doe' });
    console.log('🗑️ Documents deleted:', deleteResult.deletedCount);

  } catch (error) {
    console.error('❌ Error during CRUD operations:', error);
  } finally {
    await client.close();
    console.log('🔒 Connection closed');
  }
}

runCRUDOperations();
