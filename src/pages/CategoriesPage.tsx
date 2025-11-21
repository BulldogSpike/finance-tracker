import React from 'react';
import CategoryForm from '../components/CategoryForm';
import CategoryList from '../components/CategoryList';

const CategoriesPage: React.FC = () => {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold mb-2">Категории</h2>
      <CategoryForm />
      <CategoryList />
    </div>
  );
};

export default CategoriesPage;
