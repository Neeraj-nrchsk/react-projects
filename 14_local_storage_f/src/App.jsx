
// const nums = localStorage.setItem('num' , '1'); // to set the data 
// const name = localStorage.getItem('name'); // to get the data 
// const age = localStorage.setItem('age', '11'); 
// console.log(name);
// localStorage.removeItem('age'); // to remove the item 
// // localStorage.clear() // to remove all the data form the local storage from the browser 

// // store items in the form of object

// const user = {
//   'name' : 'Neeraj',
//   'course' : 'B.Tech',
//   'age' : '18',
//   'mob no' : '1233212343'
// }

// // localStorage.setItem(user);
// localStorage.setItem('user', JSON.stringify(user));

// // localStorage.getItem(JSON.parse(user)); // this is incorrect form 

// const savedUser = JSON.parse(localStorage.getItem('user'));
// console.log(savedUser); // Outputs the full user object


// const App = () => {
//   return (
//     <div>App</div>
//   )
// }

// export default App

import React, { useState, useEffect } from 'react';

const App = () => {
  // 1. SAFE INITIALIZATION WITH useState
  // Reads from localStorage on initial load, with a fallback object if nothing is saved yet
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved
      ? JSON.parse(saved)
      : {
          name: 'Neeraj',
          course: 'B.Tech',
          age: '18',
          'mob no': '1233212343',
        };
  });

  // 2. STORING ARRAYS (Works the exact same way as objects)
  const [skills, setSkills] = useState(() => {
    const savedSkills = localStorage.getItem('skills');
    return savedSkills ? JSON.parse(savedSkills) : ['React', 'JavaScript'];
  });

  useEffect(() => {
    // --- BASIC CRUD OPERATIONS ---
    localStorage.setItem('num', '1'); // Create / Set
    localStorage.setItem('name', 'Neeraj');
    localStorage.setItem('age', '11');

    const fetchedName = localStorage.getItem('name'); // Read / Get
    console.log('Fetched Name:', fetchedName);

    localStorage.removeItem('age'); // Delete single item
    // localStorage.clear(); // Delete ALL items in localStorage

    // --- OBJECT & ARRAY STORAGE ---
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('skills', JSON.stringify(skills));

    // --- INSPECTING ALL KEYS (.length & .key()) ---
    console.log('Total items in localStorage:', localStorage.length);
    for (let i = 0; i < localStorage.length; i++) {
      const keyName = localStorage.key(i);
      console.log(`Index ${i}: ${keyName} = ${localStorage.getItem(keyName)}`);
    }

    // --- CROSS-TAB SYNCING (storage event) ---
    // Fires when localStorage is modified in ANOTHER open tab of the same app
    const handleStorageChange = (event) => {
      if (event.key === 'user' && event.newValue) {
        setUser(JSON.parse(event.newValue));
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // 3. UPDATING AN OBJECT IN localStorage
  // (Get -> Modify -> Overwrite with setItem)
  const handleIncreaseAge = () => {
    const updatedUser = {
      ...user,
      age: String(Number(user.age) + 1),
    };
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  };

  // 4. UPDATING AN ARRAY IN localStorage
  const handleAddSkill = () => {
    const updatedSkills = [...skills, 'Node.js'];
    setSkills(updatedSkills);
    localStorage.setItem('skills', JSON.stringify(updatedSkills));
  };

  // 5. CLEARING EVERYTHING & RESETTING UI
  const handleClearAll = () => {
    localStorage.clear();
    console.log('Storage cleared! Length is now:', localStorage.length);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>User Profile (from localStorage)</h2>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Course:</strong> {user.course}</p>
      <p><strong>Age:</strong> {user.age}</p>
      <p><strong>Mobile:</strong> {user['mob no']}</p>
      <p><strong>Skills:</strong> {skills.join(', ')}</p>

      <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
        <button onClick={handleIncreaseAge}>Update Age (+1)</button>
        <button onClick={handleAddSkill}>Add "Node.js" Skill</button>
        <button onClick={handleClearAll}>Clear localStorage</button>
      </div>
    </div>
  );
};

export default App;
