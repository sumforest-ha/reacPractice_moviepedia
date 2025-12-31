import styles from './ReviewListItem.module.css';
import { useState } from 'react'
import { Modal } from '../Modal';
import { ReviewForm } from '../ReviewForm';
import placeholderImage from '../../assets/placeholder.png'

const STARS = '★★★★★';

export function ReviewListItem({ item, onUpdate, onDelete, }) {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const dateString = (new Date(item.createdAt)).toLocaleDateString()
  
  const handleEditFormSubmit = (data) => {
    onUpdate(item.id, data)
    setIsEditModalOpen(false)
  }
    
  return(
    <div className={styles.reviewListItem}>
      <img 
        className={styles.image} 
        src={item.imgUrl ?? placeholderImage} 
        alt={item.title} 
        />
      <div className={styles.rows}>
        <h1 className={styles.title}>{item.title}</h1>
        <p className={styles.rating}>{item.rating}</p>
        <p className={styles.date}>{dateString}</p>
        <p className={styles.content}>{item.content}</p>
        <div>
        <button 
          className={styles.button}
          variant="ghost"
          onClick={() => setIsEditModalOpen(true)}
          >
          수정
        </button>
        <Modal 
          isOpen={isEditModalOpen} 
          onClose={() => setIsEditModalOpen(false)} 
        >
          <h2 className={styles.modalTitle}>리뷰 수정</h2>
          <ReviewForm review={item} onSubmit={handleEditFormSubmit} />
        </Modal>
        <button 
          className={styles.button}
          variant="danger"
          onClick={() => onDelete(item.id)}
        >
          삭제
        </button>
      </div>
      </div>
    </div>
  )
} 