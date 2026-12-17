import { useState } from "react";

const App = () => {

  const [title, setTitle] = useState('');
  const [details, setDetials] = useState('');
  const [task, setTask] = useState([]);

  const formHandler = (e) => {
    e.preventDefault();
    
    const copyTask = [...task];
    copyTask.push({ title, details });
    
    setTask(copyTask);

    setTitle('');
    setDetials('');
  }

  const deleteNote = (idx) => {
    const copyTask = [...task];
    copyTask.splice(idx, 1);
    setTask(copyTask);
  }

  return (
    <div className='min-h-screen w-full bg-slate-950 text-slate-100 flex flex-col lg:flex-row'>
      
      {/* Left Side: Form Section */}
      <form 
        onSubmit={(e) => formHandler(e)}
        className='flex flex-col w-full lg:w-1/2 gap-5 p-10 bg-slate-900'
      >
        <h1 className='text-4xl font-bold text-indigo-400'>Add Notes</h1>

        <input 
          type='text' 
          placeholder='Enter Notes Heading'
          className='px-5 py-3 w-full border-2 border-slate-700 focus:border-indigo-400 bg-slate-800 text-white placeholder-slate-400 outline-none rounded font-medium'
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />

        <textarea 
          placeholder='Write Details here'
          className='px-5 py-3 w-full border-2 border-slate-700 focus:border-indigo-400 bg-slate-800 text-white placeholder-slate-400 rounded h-40 font-medium outline-none resize-none'
          value={details}
          onChange={(e) => {
            setDetials(e.target.value);
          }}
        />

        <button 
          type='submit'
          className='px-5 py-3 w-full rounded font-semibold bg-indigo-500 hover:bg-indigo-600 text-white active:scale-95 transition cursor-pointer'
        >
          Add Note
        </button>
      </form>

      {/* Right Side: Notes Display Section */}
      <div className='lg:w-1/2 lg:border-l-2 lg:border-slate-800 p-10 bg-slate-950'>
        <h1 className='text-4xl font-bold text-indigo-400'>Recent Notes</h1>
        
        <div className='flex flex-wrap items-start justify-start gap-5 mt-6 h-[90%] overflow-auto'>
          {task.map(function (elem, idx) {
            return (
              <div 
                key={idx} 
                className="flex justify-between flex-col items-start relative h-52 w-40 bg-amber-200 border-2 border-amber-300 rounded-xl text-slate-900 pt-9 pb-4 px-4 bg-[url('https://png.pngtree.com/png-vector/20230102/ourmid/pngtree-sticky-pastel-notes-aesthetic-smooth-color-paper-png-image_6548936.png')] bg-cover "
              >
                <div>
                  <h3 className='leading-tight text-xl font-bold text-slate-950'>{elem.title}</h3>
                  <p className='mt-3 leading-tight font-sm text-slate-700'>{elem.details}</p>
                </div>
                <button 
                  onClick={() => {
                    deleteNote(idx);
                  }}
                  className='w-full cursor-pointer active:scale-95 bg-rose-600 hover:bg-rose-700 py-1 text-xs rounded font-bold text-white'
                >
                  Delete
                </button>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  )
}

export default App
