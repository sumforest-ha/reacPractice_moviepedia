import styles from './ReviewListItem.module.css';
import { useState } from 'react';
import { Modal } from '@/components/Modal';
import { ReviewForm } from '@/components/ReviewForm';
import placeholderImage from '../../assets/placeholder.png';
import Button from '@/components/Button';
import formatDate from '@/utils/formatDate';
import { useLocale } from '@/contexts/LocaleContext';

const STARS = '★★★★★';

export function ReviewListItem({ item, onUpdate, onDelete }) {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  // const dateString = (new Date(item.createdAt)).toLocaleDateString()

  const locale = useLocale();

  const handleEditFormSubmit = (data) => {
    onUpdate(item.id, data);
    setIsEditModalOpen(false);
  };

  return (
    <div className={styles.reviewListItem}>
      <img
        className={styles.image}
        src={item.imgUrl ?? placeholderImage}
        alt={item.title}
      />
      <div className={styles.rows}>
        <h1 className={styles.title}>{item.title}</h1>
        <p className={styles.rating}>{STARS.slice(0, item.rating)}</p>
        <p className={styles.date}>{formatDate(item.createdAt)}</p>
        <p className={styles.content}>{item.content}</p>
        <div>
          <Button
            className={styles.button}
            variant="ghost"
            onClick={() => setIsEditModalOpen(true)}
          >
            수정
          </Button>
          <Modal
            isOpen={isEditModalOpen}
            onClose={() => setIsEditModalOpen(false)}
          >
            <h2 className={styles.modalTitle}>리뷰 수정</h2>
            <ReviewForm review={item} onSubmit={handleEditFormSubmit} />
          </Modal>
          <Button
            className={styles.button}
            variant="danger"
            onClick={() => onDelete(item.id)}
          >
            삭제
          </Button>
          <p>현재 언어: {locale}</p>
        </div>
      </div>
    </div>
  );
}
