import React, { useState } from 'react'
import style from './AddingNotes.module.css'
import { Link, useNavigate } from 'react-router-dom'
import { useFormik } from 'formik';
import axios from 'axios';
import { BarLoader } from 'react-spinners';

export default function AddingNotes() {


  const [apiError, setApiError] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate()

  function resetFunction() {
    formik.resetForm();
    setApiError(null);
  }

  function headersToken() {
    const token = "3b8ny__" + localStorage.getItem("userToken")
    return {
      token
    };
  }

  async function addNote(values) {
    setLoading(true);
    setApiError(null);

    try {
      const { data } = await axios.post(`https://note-sigma-black.vercel.app/api/v1/notes`, values, {
        headers: headersToken()
      });

      if (data.msg == "done") {
        formik.resetForm();
        navigate('/')
      }
    } catch (error) {
      setApiError(error?.response?.data?.msg || "Unable to save the note.");
    } finally {
      setLoading(false);
    }
  }

  const formik = useFormik({
    initialValues: {
      title: "",
      content: ""
    }, onSubmit: addNote
  })


  return <>
    <div className="notes-section">
      <header className={`${style.headerPanel} d-flex justify-content-between align-items-center p-3 rounded-3`}>
        <h2 className={`${style.title}`}>New Note</h2>
        <Link className={`${style.backBtn} text-decoration-none`} to={'/'}><span><i className='fas fa-angles-left me-2'></i></span>Back</Link>
      </header>

      <section className={`${style.editorPanel} mt-4 p-4 rounded-3`}>
        {apiError ? <div className='text-danger'>{apiError}</div> : null}
        <div className="row">
          <div className="col-md-6">
            <div className="content">
              <form onSubmit={formik.handleSubmit}>

                <label htmlFor="title" className={`${style.label}`}>Title</label>
                <input type="text" name='title' id='title' value={formik.values.title} className={`${style.input} mb-4`} onChange={formik.handleChange} placeholder='Example Title' />

                <label htmlFor="content" className={`${style.label}`}>Content</label>
                <textarea rows={5} type="text" name='content' id='content' value={formik.values.content} className={`${style.input}`} onChange={formik.handleChange} placeholder='Lorem ipsum dolor sit, amet consectetur adipisicing elit. Molestiae voluptatum rem dolorum quasi ea veniam soluta molestias! Facilis nisi eius veniam quasi laboriosam sapiente laborum! Culpa sunt voluptatem distinctio cupiditate!'></textarea>

                <button type='reset' onClick={resetFunction} className={`${style.resetButton} me-4`}><span><i className='fas fa-backward me-2'></i></span>Reset</button>

                {/* <div className="submitBtn text-center mt-4 text-center"> */}
                {loading ? <BarLoader
                  color='var(--accent-contrast)'
                  size={30}
                  cssOverride={
                    {
                      "backgroundColor": "var(--accent)",
                      "width": "25%",
                      "margin": "auto"
                    }
                  }
                /> :
                  <button type='submit' className={`${style.saveButton}`}><span><i className='fas fa-download me-2'></i></span>Save</button>
                }
                {/* </div> */}


              </form>
            </div>
          </div>
          <div className="col-md-6 mt-4">
            <div className="content">
              <div className={`${style.note} shadow p-4 rounded-2`}>
                <h2>{formik.values.title ? formik.values.title : "Example Title"}</h2>
                <p className={`${style.time}`}><span><i className='fas fa-clock pe-2'></i></span>5:30 am</p>
                <p className='text-secondary'>{formik.values.content ? formik.values.content : "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Molestiae voluptatum rem dolorum quasi ea veniam soluta molestias! Facilis nisi eius veniam quasi laboriosam sapiente laborum! Culpa sunt voluptatem distinctio cupiditate!"}</p>
                <div className={`${style.date}`}>
                  <p><span><i className='fas fa-calendar pe-2'></i></span>15 Feb. 2002</p>
                </div>
                <span className={`${style.options}`}><i className='fas fa-ellipsis'></i></span>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  </>
}
