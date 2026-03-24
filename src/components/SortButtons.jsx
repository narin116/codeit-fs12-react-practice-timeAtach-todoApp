//정렬: [...todos].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)) (최신순)
//정렬된 배열을 만들 때 원본 배열을 변경하지 않도록 [...todos]로 복사 후 정렬하세요
import React from "react";
//  [최신순]  [오래된순]

const SortButtons = () => {
  return (
    <div>
      <button>최신순</button>
      <button>오래된순</button>
    </div>
  );
};

export default SortButtons;
