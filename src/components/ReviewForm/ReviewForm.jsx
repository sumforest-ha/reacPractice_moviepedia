import { useEffect, useRef } from "react"
import styles from './ReviewForm.module.css';
import placeholderImage from '../../assets/placeholder.png'
import Button from "@/components/Button";
import Input from "@/components/Input";
import Select from "@/components/Select";
import Textarea from "@/components/Textarea";


export function ReviewForm ({ 
  review = {
    title:'',
    imgUrl:'',
    rating: 1,
    content: '',
  }, 
  onSubmit 
}) {
  const inputRef = useRef(null)

  const submit = (formData) => {
    const data = Object.fromEntries(formData.entries())
    onSubmit(data)
  
  }

  useEffect(()=>{
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }, [])

  return(
    <form className={styles.form} action={submit}>
      <img src={placeholderImage} />
      <div className={styles.content}>
       <div className={styles.titleRating}>
        <Input 
          name="title" 
          defaultValue={review.title} 
          placeholder="제목을 입력하세요." 
          ref={inputRef}
        />
        <Select name="rating" defaultValue={review.rating} >
          <option value={1}>★</option>
          <option value={2}>★★</option>
          <option value={3}>★★★</option>
          <option value={4}>★★★★</option>
          <option value={5}>★★★★★</option>
        </Select>
      </div>
      <Textarea
        className={styles.textarea}
        name="content" 
        placeholder="내용을 입력하세요." 
        defaultValue={review.content} 
      />
      <Button className={styles.button}>작성완료</Button>
      </div>
    </form>
  )
}