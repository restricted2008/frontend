import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import apiService from '../services/apiService'

const emojis = ['😍', '😊', '😐', '😕', '😞']
const ratings = [5, 4, 3, 2, 1]

function ReviewPage() {
  const navigate = useNavigate()
  const { batchId } = useParams()
  const { t } = useTranslation()
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')
  const [selectedEmoji, setSelectedEmoji] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (rating === 0) return

    setSubmitting(true)
    try {
      await apiService.createReview(batchId, {
        rating,
        comment,
        emoji: selectedEmoji
      })
      navigate(`/batch/${batchId}`)
    } catch (error) {
      console.error('Failed to submit review:', error)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-cream pb-24 safe-area-top safe-area-bottom">
      <div className="bg-cream border-b-2 border-green-border p-4 safe-area-top">
        <button
          onClick={() => navigate(-1)}
          className="text-2xl mb-4 tap-target text-green-primary"
          aria-label="Go back"
        >
          ←
        </button>
        <h1 className="text-2xl font-semibold text-green-primary">{t('review.title')}</h1>
      </div>

      <div className="p-4 space-y-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="card">
            <h2 className="text-lg font-semibold text-green-primary mb-4">{t('review.rating')}</h2>
            <div className="flex justify-center gap-4">
              {ratings.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRating(r)}
                  className={`text-5xl tap-target ${
                    rating >= r ? 'opacity-100' : 'opacity-30'
                  }`}
                >
                  ⭐
                </button>
              ))}
            </div>
          </div>

          <div className="card">
            <h2 className="text-lg font-semibold text-green-primary mb-4">{t('review.howDoYouFeel')}</h2>
            <div className="flex justify-center gap-4">
              {emojis.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => setSelectedEmoji(emoji)}
                  className={`text-5xl tap-target ${
                    selectedEmoji === emoji ? 'ring-2 ring-green-primary rounded-full p-2' : ''
                  }`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-green-primary">
              {t('review.comment')}
            </label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={4}
              className="input-field resize-none"
              placeholder={t('review.commentPlaceholder')}
            />
          </div>

          <button
            type="submit"
            disabled={rating === 0 || submitting}
            className="btn-primary w-full disabled:opacity-50"
          >
            {submitting ? t('common.loading') : t('review.submit')}
          </button>
        </form>
      </div>
    </div>
  )
}

export default ReviewPage
