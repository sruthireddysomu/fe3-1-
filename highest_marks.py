# Full Python program to find highest marks in each branch

# List of student records with branch and marks
students = [
    {"name": "Alice", "branch": "CSE", "marks": 85},
    {"name": "Bob", "branch": "ECE", "marks": 90},
    {"name": "Charlie", "branch": "CSE", "marks": 95},
    {"name": "David", "branch": "EEE", "marks": 88},
    {"name": "Eva", "branch": "ECE", "marks": 92},
    {"name": "Frank", "branch": "CSE", "marks": 89},
    {"name": "Grace", "branch": "MECH", "marks": 80}
]

# Dictionary to store highest marks per branch
highest_marks = {}

# Loop through students and update highest marks
for student in students:
    branch = student["branch"]
    marks = student["marks"]
    if branch not in highest_marks or marks > highest_marks[branch]:
        highest_marks[branch] = marks

# Display the result
print("Highest marks scored in each branch:")
for branch, marks in highest_marks.items():
    print(f"{branch}: {marks}")
