import { useState } from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.css';

function App() {
  const [courses, setCourses] = useState([
    'Programowanie w C#',
    ' Angular dla początkujących',
    'Kurs Django',
  ]);

  // const [formData, setFormData] = useState({
  //   name: '',
  //   courseNumber: '',
  // });

  // const handleInputChange = (e, inputName) => {
  //   setFormData(prev => ({ ...prev, [inputName]: e.target.value }));
  // };

  const [name, setName] = useState('');
  const [courseNumber, setCourseNumber] = useState('');

  // const handleNameChange = e => {
  //   setName(e.target.value);
  // };

  // const handleCourseNumber = e => {
  //   setCourseNumber(e.target.value);
  // };

  const submitForm = e => {
    e.preventDefault();
    console.log(name);
    if (courseNumber <= courses.length && courseNumber > 0) {
      console.log(courses[courseNumber - 1]);
    } else {
      console.log('Nieprawidłowy numer kursu');
    }
  };

  return (
    <div className='container'>
      <h1>Liczba kursów: {courses.length}</h1>
      <ol>
        {courses.map(el => (
          <li key={el}>{el}</li>
        ))}
      </ol>

      <form onSubmit={e => submitForm(e)}>
        <div className='form-group d-flex flex-column py-2'>
          <label htmlFor='name'>Imię i nazwisko:</label>
          <input
            className='form-control'
            type='text'
            name='name'
            id='name'
            value={name}
            onChange={e => setName(e.target.value)}
          />
        </div>
        <div className='form-group d-flex flex-column py-3'>
          <label htmlFor='courseNumber'>Numer kursu:</label>
          <input
            className='form-control'
            type='number'
            name='courseNumber'
            id='courseNumber'
            value={courseNumber}
            onChange={e => setCourseNumber(e.target.value)}
          />
        </div>
        <button className='btn btn-primary'>Zapisz do kursu</button>
      </form>
    </div>
  );
}

export default App;
