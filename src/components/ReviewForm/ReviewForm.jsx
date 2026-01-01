import { useEffect, useRef } from "react"
import styles from './ReviewForm.module.css';
import Button from "@/components/Button";
import Input from "@/components/Input";
import Select from "@/components/Select";
import Textarea from "@/components/Textarea";
import FileInput from "@/components/FileInput";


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

  useEffect(()=>{
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }, [])

  return(
    <form className={styles.form} action={onSubmit}>
      <FileInput name="imgFile" initialPreview={review.imgUrl}/>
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