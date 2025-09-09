import { Button, Modal, Table } from 'antd';
import { useRef, useState } from 'react';
import type { TableProps } from 'antd';

export interface DataType {
  id: number;
  name: string;
  phone: string;
}

interface Props {
  contacts: DataType[];
  setContacts: (value: DataType[]) => void;
  handleShowEdit: (record: DataType) => void;
}

function MainContent({ contacts, setContacts, handleShowEdit }: Props) {
  const columns: TableProps<DataType>['columns'] = [
    {
      title: 'Tên liên hệ',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Số điện thoại',
      dataIndex: 'phone',
      key: 'phone',
    },
    {
      title: 'Hành động',
      key: 'action',
      render: (_, record) => (
        <>
          <Button type="primary" style={{ marginRight: 5 }} onClick={() => handleShowEdit(record)}>
            Sửa
          </Button>
          <Button danger onClick={() => handleShow(record.id)}>
            Xóa
          </Button>
        </>
      ),
    },
  ];

  const ref = useRef<number>(-1);
  const [isOpen, setIsOpen] = useState(false);

  const handleShow = (id: number) => {
    setIsOpen(true);
    ref.current = id;
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleDelete = () => {
    setIsOpen(false);
    setContacts(contacts.filter((item) => item.id !== ref.current));
  };

  return (
    <div>
      <h3 style={{ color: 'green' }}>Danh sách liên hệ</h3>
      <Table<DataType>
        columns={columns}
        dataSource={contacts}
        rowKey="id"
        pagination={{
          pageSize: 5,
        }}
      />

      <Modal
        title="Xác nhận"
        open={isOpen}
        onOk={handleDelete}
        onCancel={handleClose}
        okText="Xóa"
        cancelText="Hủy"
      >
        <p>Bạn có chắc chắn muốn xóa hay không?</p>
      </Modal>
    </div>
  );
}

export default MainContent;
