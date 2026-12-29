import Link from 'next/link';
export default function NotFound() {
  return <section className="top wrap" style={{ minHeight: '80svh' }}><h1>Trang này không có ở Na</h1><p className="lead muted" style={{ margin: '20px 0 30px' }}>Đường dẫn có thể đã đổi. Bạn về trang chủ hoặc nhắn Na để được chỉ đúng chỗ.</p><Link className="btn" href="/">Về trang chủ</Link></section>;
}
