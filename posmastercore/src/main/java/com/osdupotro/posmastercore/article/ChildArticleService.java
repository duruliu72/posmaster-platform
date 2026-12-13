package com.osdupotro.posmastercore.article;

import java.util.List;

import com.osdupotro.posmastercore.common.ResourceNotFoundException;
import org.springframework.dao.OptimisticLockingFailureException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class ChildArticleService {

    private final ChildArticleRepository childArticleRepository;
    private final ArticleRepository articleRepository;

    ChildArticleService(ChildArticleRepository childArticleRepository, ArticleRepository articleRepository) {
        this.childArticleRepository = childArticleRepository;
        this.articleRepository = articleRepository;
    }

    public List<ChildArticleResponse> findAll(long articleId) {
        if (!articleRepository.existsById(articleId)) {
            throw ArticleService.notFound(articleId);
        }
        return childArticleRepository.findByArticleId(articleId).stream()
                .map(ChildArticleResponse::from)
                .toList();
    }

    public ChildArticleResponse findById(long articleId, long id) {
        return childArticleRepository.findByIdAndArticleId(id, articleId)
                .map(ChildArticleResponse::from)
                .orElseThrow(() -> notFound(articleId, id));
    }

    @Transactional
    public ChildArticleResponse create(long articleId, CreateChildArticleRequest request) {
        return childArticleRepository.insert(articleId, request.getTitle(), request.getContent())
                .map(ChildArticleResponse::from)
                .orElseThrow(() -> ArticleService.notFound(articleId));
    }

    @Transactional
    public ChildArticleResponse update(long articleId, long id, UpdateChildArticleRequest request) {
        return childArticleRepository.update(id, articleId, request.getVersion(), request.getTitle(), request.getContent())
                .map(ChildArticleResponse::from)
                .orElseThrow(() -> updateFailure(articleId, id));
    }

    @Transactional
    public void delete(long articleId, long id) {
        if (!childArticleRepository.deleteByIdAndArticleId(id, articleId)) {
            throw notFound(articleId, id);
        }
    }

    /** The update matched no row: either the child is gone, or its version changed since the client read it. */
    private RuntimeException updateFailure(long articleId, long id) {
        if (!childArticleRepository.existsByIdAndArticleId(id, articleId)) {
            return notFound(articleId, id);
        }
        return new OptimisticLockingFailureException(
                "Child article " + id + " was changed by someone else. Reload it and apply your changes again.");
    }

    private static ResourceNotFoundException notFound(long articleId, long id) {
        return new ResourceNotFoundException("Child article not found with id " + id + " for article " + articleId);
    }
}
