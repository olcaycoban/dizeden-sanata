import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

beforeEach(() => {
  sessionStorage.clear();
});

test("şiir etkinliğinin başlığını gösterir", () => {
  render(<App />);
  expect(
    screen.getByRole("heading", { name: /Mustafa Kemal’in Kağnısı/i })
  ).toBeInTheDocument();
});

test("dört oyun menüden ayrı açılır", async () => {
  render(<App />);
  expect(screen.getByRole("button", { name: /Eşleştir/ })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /Hangi sanat/ })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /Sözcüğü yakala/ })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /Doğru mu/ })).toBeInTheDocument();

  await userEvent.click(screen.getByRole("button", { name: /Eşleştir/ }));
  expect(screen.getByRole("heading", { name: /Dizeyi sanatına bağla/ })).toBeInTheDocument();

  await userEvent.click(screen.getByRole("button", { name: "Oyunlar" }));
  await userEvent.click(screen.getByRole("button", { name: /Doğru mu/ }));
  expect(screen.getByRole("heading", { name: /İddia bu dizeye uyuyor mu/ })).toBeInTheDocument();
});

test("yanlış yanıtta açıklama dizedeki kanıtı söyler", async () => {
  render(<App />);
  await userEvent.click(screen.getByRole("button", { name: /Hangi sanat/ }));
  await userEvent.click(screen.getByRole("button", { name: "Kişileştirme" }));
  expect(screen.getByText("Kanıt başka.")).toBeInTheDocument();
  expect(screen.getByText(/yanakları elmaya/)).toBeInTheDocument();
});

test("eşleştirmede seçilen dize bir sanata bağlanır", async () => {
  render(<App />);
  await userEvent.click(screen.getByRole("button", { name: /Eşleştir/ }));
  await userEvent.click(screen.getByRole("button", { name: /Elma elmaydı/ }));
  await userEvent.click(screen.getByRole("button", { name: "Benzetme" }));
  expect(screen.getByText("Eşleştir · 1/6 bağlandı")).toBeInTheDocument();
});
