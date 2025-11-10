import React, { useState, useEffect } from 'react'
import axios from 'axios'
import styles from '../components/CatImage.module.css'

function CatImage() {
  const [catUrl, setCatUrl] = useState('')
  const fetchCat = async () => {
    try {
      const response = await axios.get(
        'https://api.thecatapi.com/v1/images/search'
      )
      setCatUrl(response.data[0].url)
    } catch (error) {
      console.error('Error', error)
    }
  }
  useEffect(() => {
    fetchCat()
  }, [])
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Random cat:</h2>
      {catUrl ? (
        <img className={styles.image} src={catUrl}></img>
      ) : (
        <p>Loding...</p>
      )}
      <button className={styles.button} onClick={fetchCat}>
        New cat
      </button>
    </div>
  )
}
export default CatImage
