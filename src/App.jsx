import { useState } from 'react';
import { ReviewList } from './components/ReviewList';
import mockitems from './mock.json';
import { Modal } from './components/Modal';
import { ReviewForm } from './components/ReviewForm';


function App() {
  const [items, setItems] = useState(mockitems);
  const [order, setOrder] = useState('createdAt');
  const [isCreateReviewOpen, setIsCreateReviewOpen] = useState(false);
  const sortedItems = items.toSorted((a, b) => b[order] - a[order]);

  const handleCreate = (data) => {
    const now = new Date();
    const newItem = {
      id: items.length + 1,
      ...data,
      createdAt: now.valueOf(),
      updatedAt: now.valueOf(),
    };
    setItems([newItem, ...items]);
    setIsCreateReviewOpen(false);
  };

  const handleUpdate = (id,data) => {
    const index = items.findIndex((item)=> item.id === id)
    const now = new Date()
    const newItem = {
      ...items[index],
      ...data,
      updateAt: now.valueOf(),
    }
    const newItems = [
      ...items.slice(0,index),
      newItem,
      ...items.slice(index+1),
    ]
    setItems(newItems)
  }
 

  const handleDelete = (id) => {
    const nextItems = items.filter((item) => item.id !== id);
    setItems(nextItems);
  };
  return (
    <div>
      <div>
        <button
          onClick={() => {
            setOrder('createdAt');
          }}
        >
          최신순
        </button>
        <button
          onClick={() => {
            setOrder('rating');
          }}
        >
          베스트순
        </button>
        <button onClick={() => setIsCreateReviewOpen(true)}>추가하기</button>
        <Modal
          isOpen={isCreateReviewOpen}
          onClose={() => setIsCreateReviewOpen(false)}
        >
          <h2>리뷰 생성</h2>
          <ReviewForm onSubmit={handleCreate} />
        </Modal>
      </div>
      <ReviewList items={sortedItems} onUpdate={handleUpdate} onDelete={handleDelete} />
    </div>
  );
}

export default App;
