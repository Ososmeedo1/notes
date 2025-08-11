import React, { useState } from 'react'
import style from './AddingNotes.module.css'
import { Link, useNavigate } from 'react-router-dom'
import { useFormik } from 'formik';
import axios from 'axios';
import { BarLoader } from 'react-spinners';

export default function AddingNotes() {


  const [titleInputValue, setTitleInputValue] = useState('');
  const [contentInputValue, setContentInputValue] = useState('');
  const [apiError, setApiError] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate()

  const instantTitleInput = (e) => {
    setTitleInputValue(e.target.value);
    formik.handleChange(e);
  }

  const instantContentInput = (e) => {
    setContentInputValue(e.target.value)
    formik.handleChange(e);
  }

  function resetFunction() {
    setTitleInputValue("")
    setContentInputValue("")
  }

  function headersToken() {
    const token = "3b8ny__" + localStorage.getItem("userToken")
    return {
      token
    };
  }

  async function addNote(values) {
    setLoading(true);
    const { data } = await axios.post(`https://note-sigma-black.vercel.app/api/v1/notes`, values, {
      headers: headersToken()
    }).catch((error) => {
      setLoading(false)
      setApiError(error.response.data.msg)
    })

    if (data.msg == "done") {
      navigate('/')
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
      <header className='d-flex justify-content-between align-items-center bg-white p-3 rounded-3'>
        <h2 className={`${style.title}`}>New Note</h2>
        <Link className={`${style.backBtn} text-decoration-none`} to={'/'}><span><i className='fas fa-angles-left me-2'></i></span>Back</Link>
      </header>

      <section className="addNotes bg-white mt-4 p-4 rounded-3">
        {apiError ? <div className='text-danger'>{apiError}</div> : null}
        <div className="row">
          <div className="col-md-6">
            <div className="content">
              <form onSubmit={formik.handleSubmit}>

                <label htmlFor="title" className={`${style.label}`}>Title</label>
                <input type="text" name='title' id='title' className={`${style.input} mb-4`} onChange={instantTitleInput} placeholder='Example Title' />

                <label htmlFor="content" className={`${style.label}`}>Content</label>
                <textarea rows={5} type="text" name='content' id='content' className={`${style.input}`} onChange={instantContentInput} placeholder='Lorem ipsum dolor sit, amet consectetur adipisicing elit. Molestiae voluptatum rem dolorum quasi ea veniam soluta molestias! Facilis nisi eius veniam quasi laboriosam sapiente laborum! Culpa sunt voluptatem distinctio cupiditate!'></textarea>

                <button type='reset' onClick={resetFunction} className={`${style.resetButton} me-4`}><span><i className='fas fa-backward me-2'></i></span>Reset</button>

                {/* <div className="submitBtn text-center mt-4 text-center"> */}
                  {loading ? <BarLoader
                    color='#fff'
                    size={30}
                    cssOverride={
                      {
                        "backgroundColor": "#000",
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
                <h2>{titleInputValue ? titleInputValue : "Example Title"}</h2>
                <p className={`${style.time}`}><span><i className='fas fa-clock pe-2'></i></span>5:30 am</p>
                <p className='text-secondary'>{contentInputValue ? contentInputValue : "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Molestiae voluptatum rem dolorum quasi ea veniam soluta molestias! Facilis nisi eius veniam quasi laboriosam sapiente laborum! Culpa sunt voluptatem distinctio cupiditate!"}</p>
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
