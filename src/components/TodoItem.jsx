//수정 중인지 여부(isEditing)와 수정 중 입력값은 TodoItem 내부에서 관리해도 됩니다
//수정 모드 관리: TodoItem 안에서 const [isEditing, setIsEditing] = useState(false) 사용
import React, { useState } from "react";

/*
│  리액트 공부하기                  │
│  2026. 3. 18. 오후 1:00          │
│                                 │
│  (수정 모드일 때)                 │
│  [리액트 공부하기    ]            │
│  [저장] [삭제]      
*/

/*
3. 완료 처리 / 취소 (Update)
할일 목록의 항목에는 "완료" 버튼이 있어야 합니다 v
"완료" 버튼을 누르면 해당 항목이 완료 목록으로 이동합니다 TODO: PATCH
완료 목록의 항목에는 "취소" 버튼이 있어야 합니다 v
"취소" 버튼을 누르면 해당 항목이 다시 할일 목록으로 이동합니다 TODO: PATCH

4. 할일 삭제 (Delete)
각 할일에 "삭제" 버튼이 있어야 합니다 v
"삭제" 버튼을 누르면 해당 할일이 목록에서 제거됩니다 TODO: DELETE

5. 할일 제목 수정 (Update - 추가 기능)
각 할일에 "수정" 버튼이 있어야 합니다 v
"수정" 버튼을 누르면 해당 할일의 제목이 입력창으로 바뀝니다 v
입력창에는 기존 제목이 미리 채워져 있어야 합니다 v
"저장" 버튼을 누르면 수정된 제목이 저장됩니다 v TODO: PATCH
빈 문자열로는 수정할 수 없어야 합니다 v
*/
const TodoItem = ({ todo, setTodos }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [input, setInput] = useState(todo.title); //<-state는 중첩?안되었었나? 일단 지금은 오류남.
  const defaultMode = () => {
    return (
      <>
        <p>{todo.title}</p>
        <p>{todo.createdAt}</p>
        <button onClick={toggleTodo}>{todo.completed ? "취소" : "완료"}</button>
        <button onClick={deleteTodo}>삭제</button>
        <button
          onClick={() => {
            setIsEditing(true);
          }}
        >
          수정
        </button>
        {/*TroubleShooting : 계속 defaultMode화면이 표시가 안되었던 문제.
            onClick에 함수 표현식?이 아닌 함수 호출을 넣었기 때문!!!!!!!*/}
      </>
    );
  };
  const updateMode = () => {
    return (
      <>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            updateTodo();
          }}
        >
          <input
            type="text"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
            }}
          />
          <button type="submit">저장</button>
        </form>
      </>
    );
  };

  const toggleTodo = () => {};
  const deleteTodo = () => {
    setTodos((prev) => {
      const newTodos = prev.map((t) => {
        if (todo.id === t.id) {
          return;
        } else {
          return t;
        }
      });
      return newTodos;
    });
  };
  const updateTodo = () => {
    if (input.trim() === "") {
      alert("빈 제목으로 수정할 수 없습니다!");
      setInput(todo.title); //다시 원래 제목을 띄움.
    }
    //TODO: PATCH - 할 일 수정
    setTodos((prev) => {
      const newTodos = prev.map((t) => {
        if (todo.id === t.id) {
          return { ...todo, title: input };
        } else {
          return t;
        }
      });
      return newTodos;
    });
    setInput("");
    setIsEditing(false); //수정 모드 종료
  };
  return (
    <div>
      <li key={todo.id}>
        <div>{isEditing ? updateMode() : defaultMode()}</div>
      </li>
    </div>
  );
};

export default TodoItem;
