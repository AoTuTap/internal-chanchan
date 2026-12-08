"use client";

import {
  ArrowRightOutlined, BarChartOutlined, CalendarOutlined, CreditCardOutlined,
  PlusOutlined, RiseOutlined, ShoppingCartOutlined,
  SwapOutlined, WalletOutlined, CheckSquareOutlined,
} from "@ant-design/icons";
import { Button, ConfigProvider, Form, Input, InputNumber, Modal, Select, Tag } from "antd";
import viVN from "antd/locale/vi_VN";
import { useState } from "react";
import { CashFlow } from "./cash-flow";
import { demoPeriods } from "./demo-data";
import { formatMoney } from "@/lib/format-money";

type Period = keyof typeof demoPeriods;
type OrderDraft = { customer: string; quantity: number; unitPrice: number };
type Dialog = "draft" | "orders" | "posts" | null;

export function Overview() {
  const [period, setPeriod] = useState<Period>("current");
  const [dialog, setDialog] = useState<Dialog>(null);
  const [drafts, setDrafts] = useState<OrderDraft[]>([]);
  const [status, setStatus] = useState("");
  const [form] = Form.useForm<OrderDraft>();
  const data = demoPeriods[period];
  const receipts = data.receipts.reduce((total, amount) => total + amount, 0);
  const expenses = data.expenses.reduce((total, amount) => total + amount, 0);
  const metrics = [
    { label: "Dòng tiền ròng", amount: receipts - expenses, icon: RiseOutlined },
    { label: "Doanh thu", amount: data.revenue, icon: BarChartOutlined },
    { label: "Thực thu", amount: receipts, icon: WalletOutlined },
    { label: "Thực chi", amount: expenses, icon: CreditCardOutlined },
  ];

  function createDraft(draft: OrderDraft) {
    setDrafts((current) => [...current, draft]);
    form.resetFields();
    setDialog(null);
    setStatus(`Đã tạo bản nháp cho ${draft.customer} trong phiên demo.`);
  }

  return (
    <ConfigProvider locale={viVN} theme={{ token: { colorPrimary: "#4935d8", borderRadius: 10, fontFamily: "inherit" } }}>
        <main className="main-content">
          <header className="page-header">
            <h1>Tổng quan</h1>
            <div className="page-actions">
              <Select<Period> aria-label="Khoảng thời gian" value={period} onChange={setPeriod}
                size="middle" prefix={<CalendarOutlined />}
                options={[{ value: "current", label: "Tháng 12/2026" }, { value: "previous", label: "Tháng 11/2026" }]} />
              <Button type="primary" size="middle" icon={<PlusOutlined />} onClick={() => {
                setStatus("");
                setDialog("draft");
              }}>Tạo đơn</Button>
            </div>
          </header>

          <div role="status" className="demo-status">{status || "Dữ liệu mẫu · Bản xem trước"}</div>

          <section className="metrics" aria-label="Chỉ số tài chính">
            {metrics.map(({ label, amount, icon: Icon }, index) => (
              <div className={`metric ${index === 0 ? "featured" : ""}`} key={label}>
                <span><Icon />{label}</span>
                <strong>{formatMoney(amount)}</strong>
              </div>
            ))}
          </section>

          <div className="dashboard-grid">
            <CashFlow receipts={data.receipts} expenses={data.expenses} />
            <section className="panel tasks" aria-labelledby="tasks-heading">
              <h2 id="tasks-heading"><CheckSquareOutlined />Việc cần xử lý</h2>
              <button type="button" className="task" onClick={() => setDialog("orders")}>
                <span className="tile-icon"><ShoppingCartOutlined /></span><span>Đơn chờ thanh toán</span>
                <strong>5</strong><ArrowRightOutlined />
              </button>
              <button type="button" className="task" onClick={() => setDialog("posts")}>
                <span className="tile-icon"><CalendarOutlined /></span><span>Bài viết chờ đăng</span>
                <strong>3</strong><ArrowRightOutlined />
              </button>
            </section>
          </div>

          <section className="panel transactions" aria-labelledby="transactions-heading">
            <h2 id="transactions-heading"><SwapOutlined />Giao dịch gần đây</h2>
            <div className="table-scroll">
              <table>
                <thead><tr><th scope="col">Ngày</th><th scope="col">Nội dung</th>
                  <th scope="col">Loại</th><th scope="col">Số tiền</th></tr></thead>
                <tbody>{data.transactions.map(({ date, description, amount }) => (
                  <tr key={description}>
                    <td>{date}</td>
                    <td><span className="transaction-name"><span className="tile-icon">
                      {amount > 0 ? <ShoppingCartOutlined /> : <CreditCardOutlined />}
                    </span>{description}</span></td>
                    <td><Tag variant="filled" color={amount > 0 ? "purple" : "default"}>{amount > 0 ? "Thu" : "Chi"}</Tag></td>
                    <td className="amount">{amount > 0 ? "+ " : "− "}{formatMoney(Math.abs(amount))}</td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          </section>

          {drafts.length > 0 && (
            <section className="panel drafts" aria-labelledby="drafts-heading">
              <h2 id="drafts-heading">Bản nháp trong phiên</h2>
              <ul>{drafts.map((draft, index) => (
                <li key={index}>{draft.customer} · {draft.quantity} suất · {formatMoney(draft.quantity * draft.unitPrice)}</li>
              ))}</ul>
            </section>
          )}
        </main>

      <Modal open={dialog === "draft"} title="Tạo đơn nháp" okText="Tạo bản nháp" cancelText="Hủy"
        onCancel={() => setDialog(null)} onOk={() => form.submit()}>
        <p>Đơn nháp chỉ hiển thị trong phiên demo này.</p>
        <Form form={form} layout="vertical" onFinish={createDraft}
          initialValues={{ quantity: 1 }}>
          <Form.Item name="customer" label="Tên khách hàng"
            rules={[{ required: true, whitespace: true, message: "Nhập tên khách hàng" }]}>
            <Input maxLength={120} />
          </Form.Item>
          <Form.Item name="quantity" label="Số suất"
            rules={[{ required: true, type: "integer", min: 1, max: 100000, message: "Nhập số nguyên từ 1 đến 100.000" }]}>
            <InputNumber min={1} max={100000} />
          </Form.Item>
          <Form.Item name="unitPrice" label="Đơn giá (₫)"
            rules={[{ required: true, type: "integer", min: 0, max: 1000000000, message: "Nhập đơn giá nguyên từ 0 đến 1 tỷ đồng" }]}>
            <InputNumber min={0} max={1000000000} />
          </Form.Item>
        </Form>
      </Modal>
      <Modal open={dialog === "orders" || dialog === "posts"}
        title={dialog === "orders" ? "Đơn chờ thanh toán" : "Bài viết chờ đăng"}
        onCancel={() => setDialog(null)}
        footer={<Button onClick={() => setDialog(null)}>Đóng</Button>}>
        <p>{dialog === "orders" ? "5 đơn đang chờ thanh toán." : "3 bài viết đang chờ đăng."} Đây là số liệu minh họa.</p>
      </Modal>
    </ConfigProvider>
  );
}
