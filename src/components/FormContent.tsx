import { Button, Form, Input } from 'antd';
import React, { useEffect } from 'react';
import { useForm } from 'antd/es/form/Form';

import type { DataType } from './MainContent';
import type { FormProps } from 'antd';

interface Props {
  setDataEdit: (value: DataType | null) => void;
  dataEdit: DataType | null;
  contacts: DataType[];
  setContacts: (value: DataType[]) => void;
}

const FormContact = ({ setDataEdit, dataEdit, contacts, setContacts }: Props) => {
  const [form] = useForm<DataType>();

  const onFinish: FormProps<DataType>['onFinish'] = (values) => {
    // validate trùng số điện thoại
    const duplicate = contacts.some(
      (c) => c.phone === values.phone && c.id !== dataEdit?.id,
    );
    if (duplicate) {
      alert('Số điện thoại đã tồn tại!');
      return;
    }

    if (dataEdit) {
      // cập nhật
      setContacts(
        contacts.map((item) =>
          item.id === dataEdit.id ? { ...item, ...values } : item,
        ),
      );
      setDataEdit(null);
    } else {
      // thêm mới
      setContacts([{ ...values, id: new Date().getTime() }, ...contacts]);
    }
    form.resetFields();
  };

  useEffect(() => {
    form.setFieldsValue({
      ...dataEdit,
    });
  }, [dataEdit, form]);

  return (
    <Form
      form={form}
      layout="inline"
      onFinish={onFinish}
      style={{ margin: '10px 0' }}
    >
      <Form.Item
        name="name"
        rules={[{ required: true, message: 'Tên không được để trống!' }]}
      >
        <Input placeholder="Tên liên hệ..." />
      </Form.Item>

      <Form.Item
        name="phone"
        rules={[
          { required: true, message: 'Số điện thoại không được để trống!' },
          { pattern: /^[0-9]{9,11}$/, message: 'Số điện thoại không hợp lệ!' },
        ]}
      >
        <Input placeholder="Số điện thoại..." />
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit">
          {dataEdit ? 'Cập nhật' : 'Thêm'}
        </Button>
      </Form.Item>
    </Form>
  );
};

export default FormContact;
