import React, { useEffect, useState } from 'react'
import style from './Notes.module.css'
import axios from 'axios'
import { BarLoader, BeatLoader } from 'react-spinners';
import { useFormik } from 'formik';
import { object, string } from 'yup';


export default function Notes() {

  const [allNotes, setAllNotes] = useState([])
  const [loading, setLoading] = useState(true);
  const [activeMenuId, setActiveMenuId] = useState(null);
  const [editForm, setEditForm] = useState(false);
  const [specificNoteData, setSpecificNoteData] = useState({})
  const [editLoading, setEditLoading] = useState(false);
  const [noteColor, setNoteColor] = useState("blueNote");
  const [iconColor, setIconColor] = useState("blue");

  



  function headersToken() {
    const token = "3b8ny__" + localStorage.getItem("userToken")
    return {
      token
    };
  }

  async function getNotes() {
    axios.get(`https://note-sigma-black.vercel.app/api/v1/notes`, {
      headers: headersToken()
    })
      .catch((error) => {
        if (error.response.data.msg) {
          setAllNotes([]);
          setLoading(false);
        }
      })
      .then((response) => {
        if (response.data.msg == "done") {

          const finalNotes = response.data.notes.map(note => ({
            ...note,
            addTime: new Date(note.createdAt).toLocaleString('en-GB', {
              timeZone: "Africa/Cairo",
              year: 'numeric',
              month: 'short',
              day: '2-digit',
              hour: "2-digit",
              minute: "2-digit",
              hour12: true
            }),
            updateTime: new Date(note.updatedAt).toLocaleString('en-GB', {
              timeZone: "Africa/Cairo",
              year: 'numeric',
              month: 'short',
              day: '2-digit',
              hour: "2-digit",
              minute: "2-digit",
              hour12: true
            })
          }))
          setAllNotes(finalNotes)
          setLoading(false);
        }

      })

  }

  async function deleteNote(noteId) {
    setLoading(true);
    const { data } = await axios.delete(`https://note-sigma-black.vercel.app/api/v1/notes/${noteId}`, {
      headers: headersToken()
    })

    if (data.msg == "done") {
      getNotes();
      setLoading(false);
    }

  }

  function getSpecificNote(noteId, noteTitle, noteContent) {
    setSpecificNoteData({
      noteId,
      noteTitle,
      noteContent
    });

    setEditForm(true);
  }

  function titleInput(e) {
    setSpecificNoteData({ ...specificNoteData, noteTitle: e.target.value });
    formik.handleChange;
  }

  function confirmEdit(values) {
    setEditLoading(true);
    axios.put(`https://note-sigma-black.vercel.app/api/v1/notes/${specificNoteData.noteId}`, values, {
      headers: headersToken()
    })
      .then((res) => {
        if (res.data.msg == "done") {
          setEditLoading(false);
          setEditForm(false);
          getNotes();
        }
      })
      .catch((err) => {
        setEditLoading(false);
        console.log(err);
      })
  }

  const validationSchema = object({
    title: string().required("Title is required"),
    content: string().required("Content is required")
  })

  const formik = useFormik({
    initialValues: {
      title: specificNoteData?.noteTitle || "",
      content: specificNoteData?.noteContent || ""
    }, onSubmit: confirmEdit,
    validationSchema,
    enableReinitialize: true
  })



  useEffect(() => {
    getNotes()
    const handleClickOutside = (e) => {
      if (!e.target.closest('.shortcut-menu') && !e.target.closest('.options-icon')) {
        setActiveMenuId(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);

  }, [])

  const handleMenuToggle = (noteId) => {
    setActiveMenuId(prevId => prevId === noteId ? null : noteId);
  };


  return <>

    {allNotes.length ?
      loading ? <div className='loading'>
        <BeatLoader
          color='#0F0E17'
          size={30}
        />
      </div> : <section className={`${style.notesSection}`}>
        <h2 className='pb-3'>Your Notes</h2>
        <div className="row gy-3">
          <div className="col-md-2" onClick={() => { setNoteColor("blueNote"); setIconColor("blue");  }}>
            <div className={`${style.firstColor}`}></div>
          </div>
          <div className="col-md-2" onClick={() => { setNoteColor("violetNote"); setIconColor("violet");  }}>
            <div className={`${style.secondColor}`}></div>
          </div>
          <div className="col-md-2" onClick={() => { setNoteColor("orangeNote"); setIconColor("orange"); }}>
            <div className={`${style.thirdColor}`}></div>
          </div>
          <div className="col-md-2" onClick={() => { setNoteColor("pinkNote"); setIconColor("pink");  }}>
            <div className={`${style.fourthColor}`}></div>
          </div>
          <div className="col-md-2" onClick={() => { setNoteColor("blackNote"); setIconColor("black");  }}>
            <div className={`${style.fifthColor}`}></div>
          </div>
          <div className="col-md-2" onClick={() => { setNoteColor("greenNote"); setIconColor("green");  }}>
            <div className={`${style.sixthColor}`}></div>
          </div>
        </div>

        {/* <div className={`${style.wrapper} nav-search`}>
          <input type="text" placeholder='Search' className={`${style.input}`} />
          <span className={`${style.icon}`}><i className='fas fa-magnifying-glass'></i></span>
        </div> */}

        <div className="row pt-5 gy-4">
          {allNotes.map(note => (
            <div key={note._id} className={`col-md-4 col-sm-6`}>
              <div className={`${style.note} ${noteColor} shadow p-4 rounded-2 position-relative`}>
                <h2>{note.title}</h2>

                <p className="text-muted">
                  <span className={`${iconColor}`}><i className="fas fa-clock pe-2"></i></span>
                  {note.updateTime?.split(",")[1]}
                </p>

                <p className="text-secondary">{note.content}</p>

                <div className={`${style.date}`}>
                  <p><span className={`${iconColor}`}><i className="fas fa-calendar pe-2"></i></span>{note.updateTime?.split(",")[0]}</p>
                </div>

                <span className="position-absolute top-0 end-0 p-2 options-icon cursor" onClick={() => handleMenuToggle(note._id)} ><i className="fas fa-ellipsis"></i></span>

                <div className={`${style.shortcutMenu} shortcut-menu position-absolute bg-white shadow rounded p-2 ${activeMenuId === note._id ? '' : 'd-none'}`}>
                  <button className="btn btn-sm btn-outline-warning d-block mb-1 w-100" onClick={() => getSpecificNote(note._id, note.title, note.content)}>Edit</button>
                  <button onClick={() => deleteNote(note._id)} className="btn btn-sm btn-outline-danger d-block w-100">Delete</button>
                </div>

              </div>
            </div>
          ))}
        </div>
      </section> : <>
        <section className={`${style.notesSection}`}>
          <h2>Your Notes</h2>
          {/* <div className={`${style.wrapper} nav-search`}>
            <input type="text" placeholder='Search' className={`${style.input}`} />
            <span className={`${style.icon}`}><i className='fas fa-magnifying-glass'></i></span>
          </div> */}
        </section>

        <div className='noNotesMsg mt-4 bg-white p-4 rounded-4 text-center font-monospace'>
          <h2 className='fourthFont'>No notes</h2>
        </div>
      </>
    }

    {/* Editing form part */}

    {editForm ? <div className={`${style.editLightBoxContainer}`}>
      <div className={`${style.editForm} p-2`}>
        <form onSubmit={formik.handleSubmit}>
          <div className="title border-bottom">
            <input type="text" className='form-control my-3 w-100 mx-auto border-0 fs-2' name='title' value={specificNoteData?.noteTitle} onChange={(e) => { titleInput(e) }} onBlur={formik.handleBlur} />
            {formik.errors.title && formik.touched.title ? <p className='text-danger'>{formik.errors.title}</p> : ''}
          </div>
          <div className="content">
            <textarea rows={5} className='form-control my-3 border-0' name='content' value={specificNoteData?.noteContent} onChange={(e) => { setSpecificNoteData({ ...specificNoteData, noteContent: e.target.value }), formik.handleChange }} onBlur={formik.handleBlur}></textarea>
            {formik.errors.content && formik.touched.content ? <p className='text-danger'>{formik.errors.content}</p> : ''}
          </div>
          <div className="btns d-flex justify-content-end mt-5 mb-3">
            <button className='btn btn-dark me-3' type='button' onClick={() => setEditForm(false)}>Cancel</button>
            {editLoading ? <BarLoader
              color='#fff'
              size={30}
              cssOverride={
                {
                  "backgroundColor": "#000",
                  "width": "50%",
                  "margin": "auto"
                }
              }
            /> :
              <button className='btn btn-light' type='submit'>Save</button>
            }
          </div>
        </form>
      </div>
    </div> : null}


  </>
}
