package com.osdupotro.posmastercore.article;

import java.net.URI;
import java.util.List;

import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

@RestController
@RequestMapping("/api/articles/{articleId}/children")
class ChildArticleController {

    private final ChildArticleService childArticleService;

    ChildArticleController(ChildArticleService childArticleService) {
        this.childArticleService = childArticleService;
    }

    @GetMapping
    List<ChildArticleResponse> findAll(@PathVariable long articleId) {
        return childArticleService.findAll(articleId);
    }

    @GetMapping("/{id}")
    ChildArticleResponse findById(@PathVariable long articleId, @PathVariable long id) {
        return childArticleService.findById(articleId, id);
    }

    @PostMapping
    ResponseEntity<ChildArticleResponse> create(@PathVariable long articleId,
                                                @Valid @RequestBody CreateChildArticleRequest request) {
        ChildArticleResponse created = childArticleService.create(articleId, request);
        URI location = ServletUriComponentsBuilder.fromCurrentRequest()
                .path("/{id}")
                .buildAndExpand(created.getId())
                .toUri();
        return ResponseEntity.created(location).body(created);
    }

    @PutMapping("/{id}")
    ChildArticleResponse update(@PathVariable long articleId, @PathVariable long id,
                                @Valid @RequestBody UpdateChildArticleRequest request) {
        return childArticleService.update(articleId, id, request);
    }

    @DeleteMapping("/{id}")
    ResponseEntity<Void> delete(@PathVariable long articleId, @PathVariable long id) {
        childArticleService.delete(articleId, id);
        return ResponseEntity.noContent().build();
    }
}
