import ReactPaginate from "react-paginate";

type Props = {
  page: number;
  setPage: (page: number) => void;
  totalPages: number;
};

const Pagination = ({ page, setPage, totalPages }: Props) => {
  const Paginate = (ReactPaginate as any).default ?? ReactPaginate;

  return (
    <>
      {totalPages > 0 && (
        <Paginate
          pageCount={totalPages}
          forcePage={page - 1}
          onPageChange={(e: any) => setPage(e.selected + 1)}
          previousLabel="<<"
          nextLabel=">>"
          containerClassName="pagination"
          activeClassName="active"
          pageLinkClassName="pagination_link"
          nextClassName="paginate_next"
          previousClassName="paginate_prev"
          breakClassName="paginate_break"
        />
      )}
    </>
  );
};

export default Pagination;
