import { useState, useEffect } from 'react';
import { ReviewList } from '@/components/ReviewList';
import { Modal } from '@/components/Modal';
import { ReviewForm } from '@/components/ReviewForm';
import Button from '@/components/Button';
import Layout from '@/components/Layout';
import styles from './App.module.css';
import axios from './utils/axios';

const LIMIT = 10;

function App() {
  const [items, setItems] = useState([]);
  const [order, setOrder] = useState('createdAt');
  const [isCreateReviewOpen, setIsCreateReviewOpen] = useState(false);
  // const sortedItems = items.toSorted((a, b) => b[order] - a[order]);
  const [hasNext, setHasNext] = useState(false);
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleLoad = async (orderParam) => {
    const response = await axios.get('/film-reviews', {
      params: {
        order: orderParam,
        limit: LIMIT,
      },
    });
    const { reviews, paging } = response.data;
    setItems(reviews);
    setHasNext(paging.hasNext);
  };

  const handleLoadMore = async () => {
    let data = null
    setIsLoading(true)
    setError(null)
    try {
      const response = await axios.get('/film-reviews', {
      params: {
        order,
        offset: items.length,
        limit: LIMIT,
      },
    });
     data = response.data
    } catch (error) {
      setError(error)
    } finally {
      setIsLoading(false)
    }
    if (!data) return 
    const { reviews, paging } = data;
    setItems((prevItems) => [...prevItems, ...reviews]);
    setHasNext(paging.hasNext);
  };

  useEffect(() => {
    handleLoad(order);
  }, [order]);

  const handleCreate = async (data) => {
    const response = await axios.post('/film-reviews', data);
    const { review } = response.data;
    setItems((prevItems) => [review, ...prevItems]);
    setIsCreateReviewOpen(false);
  };

  const handleUpdate = async (id, data) => {
    const response = await axios.patch(`/film-reviews/${id}`, data);
    const { review } = response.data;

    setItems((prevItems) => {
      const index = prevItems.findIndex((item) => item.id === id);
      return [...items.slice(0, index), review, ...items.slice(index + 1)];
    });
  };

  const handleDelete = async (id) => {
    await axios.delete(`/film-reviews/${id}`);
    setItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };
  return (
    <Layout>
      <div className={styles.buttons}>
        <div>
          <Button
            className={styles.orderButton}
            variant={order === 'createdAt' ? 'primary' : 'ghost'}
            onClick={() => {
              setOrder('createdAt');
            }}
          >
            최신순
          </Button>
          <Button
            className={styles.orderButton}
            variant={order === 'rating' ? 'primary' : 'ghost'}
            onClick={() => {
              setOrder('rating');
            }}
          >
            베스트순
          </Button>
        </div>
        <Button
          className={styles.createButton}
          onClick={() => setIsCreateReviewOpen(true)}
        >
          추가하기
        </Button>
        <Modal
          isOpen={isCreateReviewOpen}
          onClose={() => setIsCreateReviewOpen(false)}
        >
          <h2 className={styles.modalTitle}>리뷰 생성</h2>
          <ReviewForm onSubmit={handleCreate} />
        </Modal>
      </div>
      <ReviewList
        items={items}
        onUpdate={handleUpdate}
        onDelete={handleDelete}
      />
      {hasNext && <Button disabled={isLoading} onClick={handleLoadMore}>더 불러오기</Button>}
      {error && <div>오류가 발생했습니다.</div>}
    </Layout>
  );
}

export default App;
