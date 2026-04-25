import React, { useEffect, useMemo, useState } from 'react'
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
  const [deletingNoteId, setDeletingNoteId] = useState(null);
  const [noteColor, setNoteColor] = useState("blueNote");
  const [iconColor, setIconColor] = useState("blue");
  const [searchTerm, setSearchTerm] = useState("");

  const colorChoices = [
    { noteClass: "blueNote", iconClass: "blue", label: "Blue" },
    { noteClass: "violetNote", iconClass: "violet", label: "Violet" },
    { noteClass: "orangeNote", iconClass: "orange", label: "Orange" },
    { noteClass: "pinkNote", iconClass: "pink", label: "Pink" },
    { noteClass: "blackNote", iconClass: "black", label: "Slate" },
    { noteClass: "greenNote", iconClass: "green", label: "Green" }
  ];





  function headersToken() {
    const token = "3b8ny__" + localStorage.getItem("userToken")
    return {
      token
    };
  }

  async function getNotes() {
    setLoading(true);

    try {
      const response = await axios.get(`https://note-sigma-black.vercel.app/api/v1/notes`, {
        headers: headersToken()
      });

      if (response?.data?.msg === "done") {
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
        })).sort((firstNote, secondNote) => new Date(secondNote.updatedAt) - new Date(firstNote.updatedAt));

        setAllNotes(finalNotes);
      }
    } catch (error) {
      const statusCode = error?.response?.status || error?.response?.data?.statusCode;

      if (statusCode === 404) {
        setAllNotes([]);
        return;
      }

      setAllNotes([]);
    } finally {
      setLoading(false);
    }

  }

  async function deleteNote(noteId) {
    setDeletingNoteId(noteId);

    try {
      const { data } = await axios.delete(`https://note-sigma-black.vercel.app/api/v1/notes/${noteId}`, {
        headers: headersToken()
      });

      if (data.msg == "done") {
        await getNotes();
      }
    } catch (error) {
      console.log(error);
    } finally {
      setDeletingNoteId(null);
      setActiveMenuId(null);
    }

  }

  function getSpecificNote(noteId, noteTitle, noteContent) {
    setActiveMenuId(null);
    setSpecificNoteData({
      noteId,
      noteTitle,
      noteContent
    });

    setEditForm(true);
  }

  function confirmEdit(values) {
    setEditLoading(true);
    axios.put(`https://note-sigma-black.vercel.app/api/v1/notes/${specificNoteData.noteId}`, values, {
      headers: headersToken()
    })
      .then((res) => {
        if (res.data.msg == "done") {
          setEditForm(false);
          getNotes();
        }
      })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {
        setEditLoading(false);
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

  const filteredNotes = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    if (!normalizedSearch) {
      return allNotes;
    }

    return allNotes.filter((note) => {
      return `${note.title} ${note.content}`.toLowerCase().includes(normalizedSearch);
    });
  }, [allNotes, searchTerm]);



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

    {loading ? <div className='loading'>
      <BeatLoader
        color='#0F0E17'
        size={30}
      />
    </div> : allNotes.length ? <section className={`${style.notesSection}`}>
      <div className="d-flex flex-wrap gap-3 justify-content-between align-items-center pb-3">
        <div>
          <h2 className='mb-1'>Your Notes</h2>
          <p className='text-secondary mb-0'>{filteredNotes.length} of {allNotes.length} notes visible</p>
        </div>
        <div className={`${style.searchWrapper}`}>
          <span className={`${style.searchIcon}`}><i className="fas fa-search"></i></span>
          <input
            className={`${style.searchInput}`}
            type="search"
            placeholder="Search notes"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>
      </div>
      <div className={`${style.colorChoices} row gy-3`}>
        {colorChoices.map((choice) => (
          <div key={choice.noteClass} className="col-md-2 col-4">
            <button
              type="button"
              className={`${style.colorChoice} ${noteColor === choice.noteClass ? style.colorChoiceActive : ''}`}
              onClick={() => { setNoteColor(choice.noteClass); setIconColor(choice.iconClass); }}
              aria-pressed={noteColor === choice.noteClass}
              aria-label={choice.label}
            >
              <span className={`${style[choice.noteClass === 'blueNote' ? 'firstColor' : choice.noteClass === 'violetNote' ? 'secondColor' : choice.noteClass === 'orangeNote' ? 'thirdColor' : choice.noteClass === 'pinkNote' ? 'fourthColor' : choice.noteClass === 'blackNote' ? 'fifthColor' : 'sixthColor']}`}></span>
              <span className={`${style.colorChoiceLabel}`}>{choice.label}</span>
            </button>
          </div>
        ))}
      </div>

      <div className="row pt-5 gy-4">
        {filteredNotes.map(note => (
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

              <div className={`${style.shortcutMenu} shortcut-menu position-absolute shadow rounded p-2 ${activeMenuId === note._id && !editForm ? '' : 'd-none'}`}>
                <button className="btn btn-sm btn-outline-warning d-block mb-1 w-100" onClick={() => getSpecificNote(note._id, note.title, note.content)}>Edit</button>
                <button onClick={() => deleteNote(note._id)} className="btn btn-sm btn-outline-danger d-block w-100" disabled={deletingNoteId === note._id}>
                  {deletingNoteId === note._id ? <BarLoader color='var(--accent-contrast)' size={20} cssOverride={{ "backgroundColor": "var(--accent)", "width": "100%", "margin": "auto" }} /> : 'Delete'}
                </button>
              </div>

            </div>
          </div>
        ))}
      </div>
      {!filteredNotes.length ? <div className={`${style.emptyState} mt-4 p-4 rounded-4 text-center`}>
        <h3 className="mb-2">No matches found</h3>
        <p className="mb-0 text-secondary">Try another keyword or clear the search box.</p>
      </div> : null}
    </section> : <>
      <section className={`${style.notesSection}`}>
        <h2>Your Notes</h2>
      </section>

      <div className={`${style.emptyState} noNotesMsg mt-4 p-4 rounded-4 text-center font-monospace`}>
        <h2 className='fourthFont'>No notes</h2>
      </div>
    </>
    }

    {/* Editing form part */}

    {editForm ? <div className={`${style.editLightBoxContainer}`}>
      <div className={`${style.editForm}`}>
        <div className={`${style.editHeader}`}>
          <div>
            <p className={`${style.editKicker}`}>Editing note</p>
            <h3 className={`${style.editTitle}`}>Update your note</h3>
          </div>
        </div>
        <form onSubmit={formik.handleSubmit}>
          <div className={`${style.editBody}`}>
            <div>
              <label className={`${style.editFieldLabel}`} htmlFor="title">Title</label>
              <input type="text" className={`${style.editInput} form-control`} id="title" name='title' value={formik.values.title} onChange={formik.handleChange} onBlur={formik.handleBlur} />
              {formik.errors.title && formik.touched.title ? <p className='text-danger mt-2 mb-0'>{formik.errors.title}</p> : ''}
            </div>
            <div>
              <label className={`${style.editFieldLabel}`} htmlFor="content">Content</label>
              <textarea rows={6} className={`${style.editInput} form-control`} id="content" name='content' value={formik.values.content} onChange={formik.handleChange} onBlur={formik.handleBlur}></textarea>
              {formik.errors.content && formik.touched.content ? <p className='text-danger mt-2 mb-0'>{formik.errors.content}</p> : ''}
            </div>
          </div>
          <div className={`${style.editActions}`}>
            <button className={`btn btn-outline-secondary ${style.editCancel}`} type='button' onClick={() => setEditForm(false)}>Cancel</button>
            {editLoading ? <BarLoader
              color='var(--accent-contrast)'
              size={30}
              cssOverride={
                {
                  "backgroundColor": "var(--accent)",
                  "width": "100%",
                  "margin": "auto"
                }
              }
            /> :
              <button className={`btn btn-dark ${style.editSave}`} type='submit'>Save changes</button>
            }
          </div>
        </form>
      </div>
    </div> : null}


  </>
}
