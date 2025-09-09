import { useEffect, useState } from 'react';
import Header from './components/Header';
import FormContact from './components/FormContact';
import MainContent, { type DataType } from './components/MainContent';

function App() {
  // load từ localStorage
  const [contacts, setContacts] = useState<DataType[]>(() =>
    JSON.parse(localStorage.getItem('contacts') || '[]'),
  );

  // lưu contact đang sửa
  const [dataEdit, setDataEdit] = useState<DataType | null>(null);

  const handleShowEdit = (edit: DataType) => {
    setDataEdit(edit);
  };

  // lưu vào localStorage khi contacts thay đổi
  useEffect(() => {
    localStorage.setItem('contacts', JSON.stringify(contacts));
  }, [contacts]);

  return (
    <>
      <Header />
      <FormContact
        dataEdit={dataEdit}
        contacts={contacts}
        setContacts={setContacts}
        setDataEdit={setDataEdit}
      />
      <MainContent
        contacts={contacts}
        setContacts={setContacts}
        handleShowEdit={handleShowEdit}
      />
    </>
  );
}

export default App;
