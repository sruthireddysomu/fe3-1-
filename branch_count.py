# Full Python program to group students by branch and count them

# List of student records with branch info
students = [
    {"name": "Alice", "branch": "CSE"},
    {"name": "Bob", "branch": "ECE"},
    {"name": "Charlie", "branch": "CSE"},
    {"name": "David", "branch": "EEE"},
    {"name": "Eva", "branch": "ECE"},
    {"name": "Frank", "branch": "CSE"},
    {"name": "Grace", "branch": "MECH"}
]

# Dictionary to store branch counts
branch_counts = {}

# Count students in each branch
for student in students:
    branch = student["branch"]
    branch_counts[branch] = branch_counts.get(branch, 0) + 1

# Display the result
print("Student count by branch:")
for branch, count in branch_counts.items():
    print(f"{branch}: {count}")
