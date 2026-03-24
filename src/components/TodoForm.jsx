import React, { useState } from "react";

// [할일 입력...        ] [추가]

/*
1. 할일 추가 (Create)
텍스트 입력창과 "추가" 버튼이 있어야 합니다  v
입력창에 할일을 입력하고 "추가" 버튼을 클릭하면 새로운 할일이 목록에 추가됩니다  v
추가 후 입력창은 비워져야 합니다 v
빈 문자열은 추가할 수 없어야 합니다 v
*/

const TodoForm = ({ setTodos }) => {
  const [input, setInput] = useState();
  const onAdd = () => {
    if (input.trim() === "") {
      alert("할 일을 작성해주세요!");
      setInput(""); //인풋 칸 비우기
      return;
    }
    const newTodo = {
      id: 2, //일단 이렇게 해두고, DB 연동한 이후에 없애기
      title: input,
      completed: false,
      createdAt: new Date().toLocaleString(),
    };
    setTodos((prev) => {
      return [...prev, newTodo]; //정상적으로 등록되는 것 확인 완료
    });
    setInput(""); //인풋 칸 비우기
  };
  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onAdd();
        }}
      >
        <input
          type="text"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            console.log(input);
          }}
          placeholder="할 일 입력..."
        ></input>
        <button type="submit">추가</button>
      </form>
    </div>
  );
};

export default TodoForm;
