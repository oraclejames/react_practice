function Profiles() {
    let name = "John Doe";
    let age = 30;
    let marks = [85, 90, 78, 92, 88];
    let courses = [
      { name: "Mathematics", grade: "A" },
      { name: "Science", grade: "B" },
      { name: "History", grade: "A" },
    ];
    
  return (
    // make a card like structure to display the profile information
    <div className="profile-card">
      <h1>Profiles</h1>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
      <h2>Marks</h2>
      <ul>
        {marks.map((mark, index) => (
          <li key={index}>Subject {index + 1}: {mark}</li>
        ))}
      </ul>
      <h2>Courses</h2>
      <ul>
        {courses.map((course, index) => (
          <li key={index}>
            {course.name}: {course.grade}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Profiles;