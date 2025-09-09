import { ContactsOutlined } from '@ant-design/icons';

function Header() {
  return (
    <div style={{ background: 'green', padding: '10px', color: 'white' }}>
      <h1>
        <ContactsOutlined /> Quản Lý Liên Hệ
      </h1>
    </div>
  );
}

export default Header;
