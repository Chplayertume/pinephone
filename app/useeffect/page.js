"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "expense_tracker_list_v1";

export default function Home() {
  // expense-tracker

  // const [input1, setInput1] = useState("");
  // const [input2, setInput2] = useState("");
  // const [list, setList] = useState([]);
  // useEffect(() => {
  //   try {
  //     const saved = window.localStorage.getItem("data");
  //     if (!saved) return;
  //     const parsed = JSON.parse(saved);
  //     if (Array.isArray(parsed)) {
  //       setList(parsed);
  //     }
  //   } catch (err) {
  //     console.error("Error reading localStorage:", err);
  //   }
  // }, []);
  // const updateList = (nextList) => {
  //   setList(nextList);
  //   try {
  //     window.localStorage.setItem("data", JSON.stringify(nextList));
  //   } catch (err) {
  //     console.error("Error writing to localStorage:", err);
  //   }
  // };
  // const addExpense = () => {
  //   const amount = Number(input2);
  //   if (input1.trim() === "" || !Number.isFinite(amount) || amount <= 0) return;
  //   const nextList = [{ title: input1.trim(), cost: amount }, ...list];
  //   updateList(nextList);
  //   setInput1("");
  //   setInput2("");
  //   console.log(total);
  // };
  // const deleteExpense = (index) => {
  //   const nextList = list.filter((_, i) => i !== index);
  //   updateList(nextList);
  // };
  // const calculateTotal = (list) => {
  //   let sum = 0;
  //   list.forEach((element) => {
  //     sum += element.cost;
  //   });
  //   return sum;
  // };
  // const total = calculateTotal(list);

  // to-do-list

  // let p;
  // const [toDoList, setToDoList] = useState([]);
  // const [inputValue, setInputValue] = useState("");
  // const [stat, setStat] = useState("all");
  // const addJob = () => {
  //   if (inputValue.trim() != "") {
  //     setToDoList([
  //       ...toDoList,
  //       {
  //         title: inputValue,
  //         isDone: false,
  //       },
  //     ]);
  //   }
  //   console.log(inputValue);
  //   let input = document.getElementById("input");
  //   input = "";
  // };
  // const remove = (p) => {
  //   setToDoList(toDoList.toSpliced(p, 1));
  // };
  // const changeCategory = (b) => {
  //   setStat(b);
  // };
  // const changeStat = (c) => {
  //   setToDoList(
  //     toDoList.map((todo, index) => {
  //       if (index === c) {
  //         return {
  //           ...todo,
  //           isDone: !todo.isDone,
  //         };
  //       }
  //       return todo;
  //     }),
  //   );
  //   console.log(toDoList[c].isDone);
  // };

  // const [point, setPoint] = useState(0);
  // const [isOn, setIsOn] = useState(false);
  // const [locked, setLocked] = useState(true);
  return (
    <main className="min-h-screen bg-[#eef2f6] px-4 py-10 text-slate-900 flex justify-center">
      <div className="w-150 rounded-[32px] bg-white px-8 py-10 shadow-[0_10px_35px_rgba(0,0,0,0.12)]">
        <h1 className="mb-7 text-[32px] font-extrabold text-[#111827]">
          💸 Зардлын тэмдэглэл
        </h1>

        <div className="mb-7 rounded-[25px] bg-[#101629] px-7 py-8">
          <p className="mb-1 text-[15px] font-medium text-slate-400">НИЙТ</p>
          <h2 className="text-[48px] font-bold leading-none text-white">
            {total}₮
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          <input
            type="text"
            placeholder="Юунд зарцуулсан бэ?"
            value={input1}
            onChange={(e) => setInput1(e.target.value)}
            className="h-[60px] w-full rounded-[17px] border-2 border-[#d7e0eb] bg-white px-6 text-[20px] outline-none transition placeholder:text-[#a5abb5] focus:border-[#9eb6d0]"
          />

          <input
            type="number"
            placeholder="Дүн (₮)"
            value={input2}
            onChange={(e) => setInput2(e.target.value)}
            className="h-[60px] w-[50%] rounded-[17px] border-2 border-[#d7e0eb] bg-white px-6 text-[20px] outline-none transition placeholder:text-[#a5abb5] focus:border-[#9eb6d0]"
          />

          <button
            type="button"
            onClick={addExpense}
            className="mt-0 h-[56px] w-full rounded-[17px] bg-[#3ba267] text-[22px] font-bold text-white transition hover:bg-[#328d59] active:scale-[0.99]"
          >
            Нэмэх
          </button>
        </div>

        <div className="mt-8 flex flex-col gap-3">
          {list.map((lis, index) => (
            <div
              key={index}
              className="flex items-center justify-between rounded-[18px] border border-slate-200 bg-[#f8fafc] px-5 py-4"
            >
              <div>
                <h2 className="text-[18px] font-bold text-[#172033]">
                  {lis.title}
                </h2>
                <p className="mt-1 text-[16px] font-medium text-slate-500">
                  {lis.cost}₮
                </p>
              </div>

              <button
                type="button"
                onClick={() => deleteExpense(index)}
                className="flex h-10 w-10 items-center justify-center rounded-full text-[20px] transition hover:bg-red-100"
              >
                🗑️
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* <div className="m-20 bg-white w-90 min-h-150 rounded-4xl shadow-md p-5">
        <div className="text-3xl font-bold">✅ to do list</div>
        <div className="text-xl mb-2 text-gray-400">{toDoList.length} work</div>
        <div className="flex gap-2 items-center mb-3">
          <input
            id="input"
            type="text"
            className="p-2 border-solid border-1 border-gray-300 rounded-2xl min-w-20"
            placeholder="Type here"
            onChange={(event) => {
              setInputValue(event.target.value);
            }}
          />
          <button
            onClick={addJob}
            className="bg-gray-300 text-white hover:bg-gray-400 rounded-2xl px-5 py-2"
          >
            Add
          </button>
        </div>
        <div className="flex gap-2 rounded">
          <button
            onClick={() => changeCategory("all")}
            className={`w-20 p-2 ${stat === "all" ? "bg-blue-200 hover:bg-blue-300" : "bg-gray-200 hover:bg-gray-300"} rounded-2xl mb-5 `}
          >
            All
          </button>
          <button
            onClick={() => changeCategory("done")}
            className={`w-20 p-2 ${stat === "done" ? "bg-blue-200 hover:bg-blue-300" : "bg-gray-200 hover:bg-gray-300"} rounded-2xl mb-5`}
          >
            Done
          </button>
          <button
            onClick={() => changeCategory("todo")}
            className={`w-20 p-2 ${stat === "todo" ? "bg-blue-200 hover:bg-blue-300" : "bg-gray-200 hover:bg-gray-300"} rounded-2xl mb-5`}
          >
            To Do
          </button>
        </div>
        {toDoList.map((toDo, index) => {
          if (stat === "all") {
            return (
              <div
                className="bg-gray-100 rounded-2xl p-2 mb-1 flex justify-between items-center"
                key={index}
              >
                <div className="flex gap-2">
                  <input
                    type="checkbox"
                    onChange={(event) =>
                      changeStat(index, event.target.checked)
                    }
                  />
                  <div>{toDo.title}</div>
                </div>
                <button
                  className="bg-gray-200 rounded-full px-2 py-1"
                  onClick={() => remove(index)}
                >
                  🗑️
                </button>
              </div>
            );
          } else if (stat === "done") {
            if (toDo.isDone)
              return (
                <div
                  className="bg-gray-100 rounded-2xl p-2 mb-1 flex justify-between items-center"
                  key={index}
                >
                  <div className="flex gap-2">
                    <input
                      type="checkbox"
                      onChange={(event) =>
                        changeStat(index, event.target.checked)
                      }
                    />
                    <div>{toDo.title}</div>
                  </div>
                  <button
                    className="bg-gray-200 rounded-full px-2 py-1"
                    onClick={() => remove(index)}
                  >
                    🗑️
                  </button>
                </div>
              );
          } else {
            if (!toDo.isDone) {
              return (
                <div
                  className="bg-gray-100 rounded-2xl p-2 mb-1 flex justify-between items-center"
                  key={index}
                >
                  <div className="flex gap-2">
                    <input
                      type="checkbox"
                      onChange={(event) =>
                        changeStat(index, event.target.checked)
                      }
                    />
                    <div>{toDo.title}</div>
                  </div>
                  <button
                    className="bg-gray-200 rounded-full px-2 py-1"
                    onClick={() => remove(index)}
                  >
                    🗑️
                  </button>
                </div>
              );
            }
          }
        })}
      </div> */}

      {/* <h1 className="text-5xl font-bold mb-10">useState</h1> */}
      {/* <div className="flex gap-5">
        <div className="bg-gray-200 rounded-3xl flex flex-col items-center gap-5 p-5 w-60 h-60">
          <div className="font-bold">🔢 Counter</div>
          <div className="text-8xl">{point}</div>
          <div className="flex gap-5 justify-center">
            <button
              onClick={() => setPoint(point - 1)}
              className="text-4xl bg-gray-300 rounded-full px-4"
            >
              -
            </button>
            <button
              onClick={() => setPoint(point + 1)}
              className="text-3xl bg-gray-300 rounded-full px-3"
            >
              +
            </button>
          </div>
        </div>
        <div
          className={`${!isOn ? "bg-blue-950" : "bg-yellow-200"} text-white rounded-3xl flex flex-col items-center gap-5 p-5 w-60 h-60`}
        >
          <div className="font-bold">💡 Light</div>
          <div className="text-8xl">{isOn ? "☀️" : "🌑"}</div>
          <button
            onClick={() => setIsOn(!isOn)}
            className="text-2xl font-bold bg-yellow-300 text-black rounded-full px-4 py-1"
          >
            {isOn ? "Turn Off" : "Turn On"}
          </button>
        </div>
        <div className="bg-gray-200 rounded-3xl flex flex-col items-center gap-5 p-5 w-60">
          <div className="font-bold">🔒 secret message</div>
          <div className="text-8xl">{locked ? "🔒" : "🔓"}</div>
          <div className="flex gap-5 justify-center">
            <button
              onClick={() => setLocked(!locked)}
              className="text-2xl font-bold bg-yellow-300 text-black rounded-full px-4 py-1"
            >
              {locked ? "show" : "hide"}
            </button>
          </div>
          <div style={{ display: locked ? "none" : "block" }}>Hi</div>
        </div>
      </div> */}
    </main>
  );
}
