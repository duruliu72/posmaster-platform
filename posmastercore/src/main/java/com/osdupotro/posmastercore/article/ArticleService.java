package com.osdupotro.posmastercore.article;

import java.util.List;

import com.osdupotro.posmastercore.common.PageResponse;
import com.osdupotro.posmastercore.common.ResourceNotFoundException;
import org.springframework.dao.OptimisticLockingFailureException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class ArticleService {

    private final ArticleRepository articleRepository;
    private final ChildArticleRepository childArticleRepository;

    ArticleService(ArticleRepository articleRepository, ChildArticleRepository childArticleRepository) {
        this.articleRepository = articleRepository;
        this.childArticleRepository = childArticleRepository;
    }

    public PageResponse<ArticleSummaryResponse> findAll(int page, int size) {
        List<ArticleSummaryResponse> content = articleRepository.findSummaries(size, (long) page * size).stream()
                .map(ArticleSummaryResponse::from)
                .toList();
        return PageResponse.of(content, page, size, articleRepository.count());
    }

    public ArticleResponse findById(long id) {
        Article article = articleRepository.findById(id).orElseThrow(() -> notFound(id));
        return ArticleResponse.from(article, childArticleRepository.findByArticleId(id));
    }

    @Transactional
    public ArticleResponse create(CreateArticleRequest request) {
        Article article = articleRepository.insert(request.getTitle(), request.getContent(), request.getAuthor());
        return ArticleResponse.from(article, List.of());
    }

    @Transactional
    public ArticleResponse update(long id, UpdateArticleRequest request) {
        Article article = articleRepository
                .update(id, request.getVersion(), request.getTitle(), request.getContent(), request.getAuthor())
                .orElseThrow(() -> updateFailure(id));
        return ArticleResponse.from(article, childArticleRepository.findByArticleId(id));
    }

    /** Child articles are removed by the database (ON DELETE CASCADE). */
    @Transactional
    public void delete(long id) {
        if (!articleRepository.deleteById(id)) {
            throw notFound(id);
        }
    }

    /** The update matched no row: either the article is gone, or its version changed since the client read it. */
    private RuntimeException updateFailure(long id) {
        if (!articleRepository.existsById(id)) {
            return notFound(id);
        }
        return new OptimisticLockingFailureException(
                "Article " + id + " was changed by someone else. Reload it and apply your changes again.");
    }

    static ResourceNotFoundException notFound(long id) {
        return new ResourceNotFoundException("Article not found with id " + id);
    }
}
