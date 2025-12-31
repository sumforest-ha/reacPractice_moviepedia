
import { ReviewListItem } from '@/components/ReviewListItem';
import styles from './ReviewList.module.css';

export function ReviewList({ items, onUpdate, onDelete }) {
  return (
    <ul className={styles.reviewList}>
      {items.map((item) => (
        <li key={item.id}>
          <ReviewListItem item={item} onUpdate={onUpdate} onDelete={onDelete} />
        </li>
      ))}
    </ul>
  );
}
